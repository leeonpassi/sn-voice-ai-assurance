import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>readFileSync(p,'utf8');
const dir='servicenow/dist/app/update/';
const pages=readdirSync(dir).filter(f=>f.startsWith('sys_ui_page_'));
assert.equal(pages.length,1);
const xml=read(dir+pages[0]);
const {scope}=JSON.parse(read('servicenow/now.config.json'));
assert.ok(xml.includes('/uxasset/externals/'+scope+'/main.jsdbx'));
assert.ok(!xml.includes('src="./main.jsx"'));
assert.ok(!xml.includes('</!doctype>'));
assert.ok(read('servicenow/dist/static/main.jsdbx').length>500);
assert.equal(read('policy.mjs').replace('./tools.mjs','./tools.js'),read('servicenow/src/client/policy.js'));
assert.equal(read('sample.json'),read('servicenow/src/client/sample.json'));

const guide=JSON.parse(read('servicenow/src/client/guide.json'));
assert.deepEqual(guide.good,JSON.parse(read('passing.json')));
assert.equal(guide.endpoint.split('/')[2],scope);
const server=read('servicenow/src/server/run.server.js');
assert.ok(server.includes(read('sample.json').trim()));
for(const file of ['sys_script_include_','sn_aia_agent_','sn_aia_usecase_','sys_ws_operation_']){
 assert.ok(readdirSync(dir).some(f=>f.startsWith(file)),file);
}
