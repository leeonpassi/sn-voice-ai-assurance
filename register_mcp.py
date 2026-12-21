"""Register the scoped lookup with MCP Server Console. Run with an SDK admin alias."""
import argparse, json, re, subprocess
from pathlib import Path
from urllib import request, parse, error

cfg = json.loads(Path('servicenow/now.config.json').read_text())
scope = cfg['scope']
parser = argparse.ArgumentParser()
parser.add_argument('instance')
parser.add_argument('alias')
parser.add_argument('--apply', action='store_true')
args = parser.parse_args()
if not re.fullmatch(r'[a-z0-9-]+\.service-now\.com', args.instance):
    raise ValueError('Unexpected host')
host = 'https://' + args.instance
auth = subprocess.run(['now-sdk','auth','--print',args.alias,'--format','headers'],
                      text=True,capture_output=True,check=True)
if host+' ' not in auth.stderr+auth.stdout:
    raise ValueError('Alias mismatch')
headers = {'Content-Type':'application/json','Accept':'application/json'}
for line in auth.stdout.splitlines():
    key,_,val=line.partition(':')
    if key in ('Cookie','X-UserToken'):
        headers[key]=val.strip()
client = request.build_opener(type('NoRedirect',(request.HTTPRedirectHandler,),{
    'redirect_request':lambda *a:None})())

def table(name, query, fields, data=None):
    url = host+'/api/now/table/'+name+'?'+parse.urlencode(dict(
        sysparm_query=query,sysparm_limit=2,sysparm_fields='sys_id,'+fields,
        sysparm_exclude_reference_link='true'))
    req = request.Request(url,headers=headers,data=json.dumps(data).encode() if data else None)
    with client.open(req,timeout=30) as response:
        return json.load(response)['result']

def ensure(name, query, spec):
    fields = ','.join(spec)
    rows = table(name, query, fields)
    if not rows and args.apply and spec:
        table(name, query, fields, dict(spec,sys_scope=cfg['scopeId']))
        rows = table(name, query, fields)
    if len(rows)!=1:
        raise ValueError('Missing or ambiguous '+name)
    row = rows[0]
    for key,val in spec.items():
        if row.get(key)!=val:
            raise ValueError('Drift in '+name+'.'+key)
    print('Verified', name, flush=True)
    return row['sys_id']

role = ensure('sys_user_role','name='+scope+'.requester',{})
category = ensure('sn_mcp_tool_category_defn_metadata','category_name=rest_api',{})
server = ensure('sn_mcp_server_registry','name='+scope,dict(
    name=scope,label=cfg['name'],short_description='Read a decision owned by the caller',
    source='custom',status='active',url=host+'/sncapps/mcp-server/mcp/'+scope))
route = '/'+scope+'/voice_checks/lookup'
tool = ensure('sn_mcp_tool_definition','name='+scope+'.lookup',dict(
    name=scope+'.lookup',label=cfg['name']+' lookup',source='custom',active='true',
    description='Return only the recorded advisory decision for your own run. Never authorizes action.',
    tool_access_roles=role,tool_category=category,
    tool_artifact_id=json.dumps(dict(httpMethod='POST',route=route))))
ensure('sn_mcp_tool_input_defn','tool_definition='+tool+'^name=run_id',dict(
    tool_definition=tool,name='run_id',type='string',required='true',active='true',
    description='32 lowercase hexadecimal characters identifying your decision snapshot',
    fully_qualified_input_name='$.run_id',category='request_body'))
ensure('sn_mcp_server_tool_definition_assoc','mcp_server='+server+'^tool_definition='+tool,
       dict(mcp_server=server,tool_definition=tool,enabled='true',visibility='model'))
