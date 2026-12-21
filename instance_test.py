"""Run from the repository root with a private SDK alias and a sandbox host."""
import argparse
import json
from pathlib import Path
import subprocess
import urllib.request
import urllib.error
import re
import uuid

parser = argparse.ArgumentParser()
parser.add_argument('instance', help='Instance hostname without scheme')
parser.add_argument('alias')
parser.add_argument('--agent', action='store_true', help='Also invoke the AI workflow using the fixed synthetic sample')
args = parser.parse_args()
if not re.fullmatch(r'[a-z0-9-]+\.service-now\.com',args.instance):
    raise ValueError('Expected a ServiceNow instance hostname')
scope = json.loads(Path('servicenow/now.config.json').read_text())['scope']
base = 'https://' + args.instance + '/api/' + scope + '/voice_checks/'
data = json.loads(Path('sample.json').read_text())
auth = subprocess.run(['now-sdk','auth','--print',args.alias,'--format','headers'],
                      text=True,capture_output=True,check=True)
if 'https://' + args.instance + ' ' not in auth.stderr + auth.stdout:
    raise ValueError('Alias target could not be verified')
headers = {'Content-Type':'application/json','Accept':'application/json'}
for line in auth.stdout.splitlines():
    key,_,val=line.partition(':')
    if key in ('Cookie','X-UserToken'):
        headers[key]=val.strip()
if 'Cookie' not in headers:
    raise ValueError('Missing private session')

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):
        return None

client=urllib.request.build_opener(NoRedirect())
def post(route,body,expected=200):
    req=urllib.request.Request(base+route,headers=headers,data=json.dumps(body).encode())
    try:
        with client.open(req,timeout=60) as resp:
            status,result=resp.status,({} if resp.status==202 else json.load(resp))
    except urllib.error.HTTPError as exc:
        status,result=exc.code,{}
    if status!=expected:
        raise RuntimeError(f'{route} returned {status} instead of {expected}')
    return result

body={'action':'submit','source':'simulation','key':uuid.uuid4().hex,'input':data}
record=post('run',body)['result']
assert record['result']['decision']=='FAIL'
assert post('run',body)['result']==record
lookup=post('lookup',{'run_id':record['id']})['result']
assert lookup==dict(decision=record['result']['decision'], source='simulation', advisory=True)
post('lookup',{'run_id':'bad'},404)
post('lookup',{'run_id':record['id'],'action':'review'},404)
print('Verified owner lookup, malformed id and extra field refusal')
assert post('run',{'action':'read','id':record['id']})['result']==record
post('run',{**body,'input':{}},409)
post('run',{'action':'review','verdict':'accept','id':record['id']},409)
print('Verified persisted decision, duplicate replay, conflicting payload and self-review denial')
def rpc(method,params):
    return post('mcp',{'jsonrpc':'2.0','id':1,'method':method,'params':params})

assert rpc('initialize',{'protocolVersion':'2025-03-26','capabilities':{},'clientInfo':{'name':'test','version':'1'}})['result']['protocolVersion']=='2025-03-26'
post('mcp',{'jsonrpc':'2.0','method':'notifications/initialized'},202)
name=rpc('tools/list',{})['result']['tools'][0]['name']
assert name==scope+'_evaluate'
text=rpc('tools/call',{'name':name,'arguments':{'scenario':data}})['result']['content'][0]['text']
assert json.loads(text)['decision']=='FAIL'
assert rpc('tools/call',{'name':'unknown','arguments':{}})['error']['code']==-32602
print('Verified MCP initialization, discovery, result and unknown-tool rejection')
good=json.loads(Path('passing.json').read_text())
assert post('run',{**body,'key':uuid.uuid4().hex,'input':good})['result']['result']['decision']=='PASS'
post('run',{**body,'key':uuid.uuid4().hex,'input':{'rows':[]}},422)
print('Verified corrected decision and malformed batch rejection')
if args.agent:
    result=post('run',{'action':'agent_sample','id':record['id']})['result']['execution']
    print("Workflow submission",result.get("status"),(result.get("error") or {}).get("code"))
    if result.get("status")=="error":raise RuntimeError("Agent workflow was not started")
    import time
    import urllib.parse

    def records(table,query,fields):
        params=urllib.parse.urlencode({'sysparm_query':query,'sysparm_fields':fields,
                                       'sysparm_limit':4,'sysparm_exclude_reference_link':'true'})
        req=urllib.request.Request('https://'+args.instance+'/api/now/table/'+table+'?'+params,headers=headers)
        with client.open(req,timeout=20) as resp:
            return json.load(resp)['result']

    for attempt in range(20):
        time.sleep(5)
        plans=records('sn_aia_execution_plan','related_task_record='+record['id']+'^usecase=04258a5316f25df48ab675800251de0d',
                      'state,status,sys_id')
        if plans and plans[0]['state']=='completed':
            assert plans[0]['status']=='success'
            executions=records('sn_aia_tools_execution','execution_plan_id='+plans[0]['sys_id'],'execution_status,response')
            if any(row['execution_status']=='success' and
                   json.loads(row['response'])['result'].get('decision')=='FAIL' for row in executions):
                print('Verified completed agent workflow and expected tool decision')
                break
    else:
        raise RuntimeError('Workflow completion or expected tool result not verified')
