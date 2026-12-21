"""Smoke test a registered server using a caller-owned synthetic run."""
import argparse
import getpass
import json
import re
from pathlib import Path
from urllib import request

parser = argparse.ArgumentParser()
parser.add_argument('instance')
parser.add_argument('run_id')
parser.add_argument('expected')
args = parser.parse_args()
if not re.fullmatch(r'[a-z0-9-]+\.service-now\.com',args.instance):
    raise ValueError('Expected a ServiceNow hostname')
if not re.fullmatch('[0-9a-f]{32}',args.run_id):
    raise ValueError('Invalid run id')
scope = json.loads(Path('servicenow/now.config.json').read_text())['scope']
url = 'https://'+args.instance+'/sncapps/mcp-server/mcp/'+scope
headers = {'Authorization':'Bearer '+getpass.getpass('Short-lived OAuth access token: '),
           'Accept':'application/json, text/event-stream','Content-Type':'application/json'}
client = request.build_opener(type('NoRedirect',(request.HTTPRedirectHandler,),{
    'redirect_request':lambda *a:None})())

def send(method,params,seq=None):
    body = dict(jsonrpc='2.0',method=method,params=params)
    if seq is not None:
        body['id'] = seq
    req = request.Request(url,headers=headers,data=json.dumps(body).encode())
    with client.open(req,timeout=30) as response:
        if response.headers.get('Mcp-Session-Id'):
            headers['Mcp-Session-Id'] = response.headers['Mcp-Session-Id']
        if seq is None:
            return
        if response.headers.get_content_type()=='text/event-stream':
            for line in response:
                if line.startswith(b'data:'):
                    message = json.loads(line[5:])
                    if message.get('id')==seq:
                        break
            else:
                raise RuntimeError('Missing response')
        else:
            message = json.load(response)
        if message.get('id')!=seq or 'result' not in message:
            raise RuntimeError('Protocol error during '+method)
        return message['result']

init = send('initialize',dict(protocolVersion='2025-03-26',capabilities={},
                              clientInfo=dict(name='decision-check',version='1')),1)
headers['MCP-Protocol-Version'] = init['protocolVersion']
send('notifications/initialized',{})
listing = send('tools/list',{},2)
if len(listing['tools'])!=1 or listing.get('nextCursor'):
    raise RuntimeError('Expected exactly one visible tool')
tool = listing['tools'][0]
if tool['name'] not in (scope+'.lookup',scope+'_lookup') or 'run_id' not in tool['inputSchema']['properties']:
    raise RuntimeError('Unexpected lookup schema')
result = send('tools/call',dict(name=tool['name'],arguments={'run_id':args.run_id}),3)
if result.get('isError'):
    raise RuntimeError('Tool execution failed')
value = json.loads(result['content'][0]['text'])
if value.get('result',value)!=dict(decision=args.expected,source='simulation',advisory=True):
    raise RuntimeError('Unexpected advisory result')
print('Verified native MCP initialization, discovery and decision')
