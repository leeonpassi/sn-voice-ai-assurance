import {spawnSync} from 'node:child_process';
import {performance} from 'node:perf_hooks';
const start=performance.now();
const proc=spawnSync('npm',['run','build'],{cwd:'servicenow',stdio:'inherit',env:{...process.env,NO_TELEMETRY:'1'}});
console.log(JSON.stringify({method:'Now SDK',phase:'build',seconds:(performance.now()-start)/1000,passed:proc.status===0,node:process.version}));
process.exitCode=proc.status??1;
