import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const url='http://127.0.0.1:8332/v1/runs';
const key=role=>'Bearer '+readFileSync('.data/'+role,'utf8').trim();
const id='sample-v1';
const response=await fetch(url,{method:'POST',headers:{Authorization:key('writer'),
  'Content-Type':'application/json','Idempotency-Key':id},body:readFileSync('sample.json','utf8')});
assert.equal(response.status,200);
const result=await response.json();
const replay=await fetch(url+'/'+id+'/replay',{headers:{Authorization:key('reviewer')}});
assert.equal(replay.status,200);
assert.deepEqual((await replay.json()).recorded,result);
console.log(result);
