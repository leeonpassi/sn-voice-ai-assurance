import test from 'node:test';
import assert from 'node:assert/strict';
import {ledger,api} from './service.mjs';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {randomUUID} from 'node:crypto';
import {once} from 'node:events';
import {evaluate,fields} from './policy.mjs';
import {runInNewContext} from 'node:vm';
const sample=JSON.parse(readFileSync('sample.json'));
const passing=JSON.parse(readFileSync("passing.json"));

test('durable replay, request conflict and one-shot approval',()=>{
  const dir=mkdtempSync(tmpdir()+'/runs-');
  const db=dir+'/db';
  let store=ledger(db);
  try{
    const result=store.submit('one',passing);
    store.close();
    store=ledger(db);
    assert.deepEqual(store.submit('one',passing),result);
    assert.equal(store.replay('one').changed,false);
    assert.throws(()=>store.submit('one',{}),/conflict/);
    const review={digest:result.digest,verdict:'accept'};
    assert.throws(()=>store.review('one',{...review,digest:'stale'}),/conflict/);
    assert.equal(store.review('one',review).queued,true);
    assert.throws(()=>store.review('one',review),/conflict/);
    if(!evaluate(sample,Date.now()).eligible){
      const blocked=store.submit('two',sample);
      assert.throws(()=>store.review('two',{digest:blocked.digest,verdict:'accept'}),/blocked/);
    }
  }finally{store.close();rmSync(dir,{recursive:true});}
});

test('ServiceNow dispatch holds by default and correlates response',()=>{
  const script=readFileSync('servicenow/src/server/dispatch.server.js','utf8');
  let enabled=false;
  const row={stage:'queued',payload:JSON.stringify(sample),getUniqueValue:()=> 'one',
    getValue:k=>row[k],get:()=>true,setValue:(k,v)=>row[k]=v,update(){}};
  const context={current:row,GlideRecord:function(){return row},gs:{getProperty:()=>String(enabled)},
    sn_ws:{RESTMessageV2:class{
      setRequestHeader(){} setHttpTimeout(){} setRequestBody(raw){assert.deepEqual(JSON.parse(raw),sample)}
      execute(){return {getHeader:()=> 'trace',getStatusCode:()=>200,
        getBody:()=>JSON.stringify({id:'one',...evaluate(sample,Date.now())})}}
    }}};
  runInNewContext(script,context);
  assert.equal(row.stage,'held');
  enabled=true;row.stage='queued';
  runInNewContext(script,context);
  assert.equal(row.stage,'complete');
});

test('separate submit and review credentials',async()=>{
  const writer=randomUUID(),reviewer=randomUUID();
  const db=ledger(':memory:');
  const server=api(db,writer,reviewer).listen(0,'127.0.0.1');
  await once(server,'listening');
  try{
    const url='http://127.0.0.1:'+server.address().port+'/v1/runs';
    const call=key=>fetch(url,{method:'POST',headers:{Authorization:'Bearer '+key,'Idempotency-Key':'one'},body:JSON.stringify(sample)});
    assert.equal((await call(reviewer)).status,403);
    assert.equal((await call(writer)).status,200);
    const replay=key=>fetch(url+'/one/replay',{headers:{Authorization:'Bearer '+key}});
    assert.equal((await replay(writer)).status,403);
    assert.equal((await replay(reviewer)).status,200);
  }finally{server.close();db.close();}
});
const guide=JSON.parse(readFileSync('servicenow/src/client/guide.json'));
function runtime(allow=true){
 const sandbox={Class:{create:()=>function(){}},gs:{hasRole:()=>allow}};
 for(const name of ['scorecard','engine','DecisionLookup'])runInNewContext(readFileSync('servicenow/src/server/'+name+'.server.js','utf8'),sandbox);
 return sandbox;
}
test('Build Agent scorecard, SDK and local policy agree for every single-field variant',()=>{
 const s=runtime(),engine=new s.DecisionEngine();
 for(const data of [sample,passing]){
 for(const [i,row] of data.rows.entries())for(const k of Object.keys(row).slice(1)){
 const limit=fields[k][1];
 for(const value of Array.isArray(limit)?limit:[0,limit,1]){
 const changed=structuredClone(data);changed.rows[i][k]=value;
 const actual=engine.evaluate(changed,Date.now());
 assert.deepEqual(JSON.parse(JSON.stringify(actual.evidence)),evaluate(changed).evidence);
 }}}
 assert.equal(evaluate(sample).eligible,false);
 assert.equal(evaluate(passing).eligible,true);
});
test('invalid, duplicate and oversize batches fail closed',()=>{
 const first=sample.rows[0];
 for(const rows of [[],[first,first],[{...first,extra:true}],Array(101).fill(first),[null]])assert.throws(()=>evaluate({rows}));
 const card=new (runtime().PartnerScorecard)();
 const valid={id:'test',passed:true};
 for(const checks of [[],[valid,valid],[{id:'test',passed:1}],Array(101).fill(valid)])assert.throws(()=>card.score(checks));
});
test('role and owner checks',()=>{
 const blocked=runtime(false);
 assert.throws(()=>new blocked.DecisionEngine().evaluate(sample,0));
 const s=runtime();s.DecisionEngine.prototype.read=()=>({own:false,result:{decision:'X'}});
 assert.equal(new s.DecisionLookup().lookup('a'.repeat(32)),'UNAVAILABLE');
});
test('agent returns the policy result, rejects malformed scenarios',()=>{
 for(const data of [sample,passing,null]){
 const ctx=runtime();ctx.inputs={scenario:JSON.stringify(data)};
 const result=runInNewContext(readFileSync('servicenow/src/server/agent.server.js','utf8'),ctx);
 if(data)assert.equal(result.decision,evaluate(data).decision);
 else assert.ok(result.error);
 }
});
