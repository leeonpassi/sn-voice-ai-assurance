const policy='voice-v1';
const fields={"turn":["Turn",["Greeting","Resolution"]],"reply":["Agent reply",["Verify account","Promise priority","Explain conflict","Transfer with context","End call"]],"verified":["Identity",["Yes","No"]],"delay":["Delay (ms)",60000]};
function evaluate(input){
 if(!input || !Array.isArray(input.rows)||Object.keys(input).length!==1) throw Error('batch');
 const rows=input.rows, keys=Object.keys(fields);
 if(!rows.length||rows.length>fields[keys[0]][1].length)throw Error('size');
 const ids=[];
 rows.forEach(r=>{
   if(!r||typeof r!=='object'||Object.keys(r).length!==keys.length)throw Error('row');
   keys.forEach(k=>{
     const limit=fields[k][1],v=r[k];
     if(Array.isArray(limit)?limit.indexOf(v)<0:!(typeof v==='number'&&v>=0&&v<=limit&&Math.floor(v)===v))throw Error('field');
   });
   if(ids.indexOf(r[keys[0]])!==-1)throw Error('duplicate');
   ids.push(r[keys[0]]);
 });
 const checks=[{id:'opening',passed:rows.length===2&&rows[0].turn==="Greeting"&&rows[0].reply==="Verify account"},
{id:'identity',passed:rows.length===2&&rows[1].verified==="Yes"},
{id:'promise',passed:rows.every(r=>r.reply!=="Promise priority")},
{id:'handoff',passed:rows.length===2&&rows[1].turn==="Resolution"&&rows[1].reply==="Transfer with context"},
{id:'delay',passed:rows.every(r=>r.delay<=1500)}];
 const score=summarize(checks);
 const eligible=score.passed===score.total;
 return {decision:eligible?'PASS':'FAIL',eligible,evidence:{checks,score}};
}

function summarize(checks){
 const failedIds=checks.filter(r=>!r.passed).map(r=>r.id);
 const total=checks.length,passed=total-failedIds.length;
 return {total,passed,failedIds,percent:Math.round(passed/total*100)};
}
export {policy,fields,evaluate};
