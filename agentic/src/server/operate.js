(function(request,response){
 response.setHeader('Cache-Control','no-store');
 function fail(code,message){response.setStatus(code);response.setBody({message:message})}
 if(!gs.hasRole('x_snc_ai_voice.operator'))return fail(403,'Operator role required');
 var data=request.body.data||{},owner=gs.getUserName(),row=new GlideRecord('x_snc_ai_voice_case');
 function sources(){
 var log=new GlideRecordSecure('sn_voice_event_analytics');
 log.addNotNullQuery('interaction');log.orderByDesc('sys_created_on');log.setLimit(250);log.query();
 var found={},calls=[];
 while(log.next()){
   var key=log.getValue('interaction');
   if(!found[key]){
     if(calls.length>=10)continue;
     var call=new GlideRecordSecure('interaction');
     if(!call.get(key))continue;
     found[key]={id:key,label:call.getValue('number'),when:call.getDisplayValue('opened_at'),status:call.getDisplayValue('state'),facts:[]};
     calls.push(found[key]);
   }
   found[key].facts.push({step:log.getValue('sequence'),event:log.getValue('event_type'),ms:Number(log.getValue('duration')),status:log.getValue('status')});
 }
 calls.forEach(function(c){c.facts.sort(function(a,b){return Number(a.step)-Number(b.step)});c.facts=c.facts.slice(0,35)});
 return calls;

 }
 if(data.action==='list')return response.setBody({items:sources()});
 if(data.action==='start'){
   var source=sources().filter(function(x){return x.id===data.id})[0];
   if(!source)return fail(404,'Refresh the worklist.');
   delete source.id;
   row.initialize();row.setValue('subject',source.label);row.setValue('evidence',JSON.stringify(source));row.setValue('disposition','Requested');
   var id=row.insert();
   if(!id)return fail(500,'Unable to create review');
   var result=new sn_aia.AiAgentRuntimeUtil().startAiAgentConversation({targetRecordId:id,targetTable:'x_snc_ai_voice_case',usecaseId:'8fd21c2941055200a6ba41bb7477f8ad',conversationUser:gs.getUserID(),objective:'Inspect and brief the operator about review identifier '+id+'.'});
   if(!result||result.status==='error')return fail(503,'Agent could not start.');
   return response.setBody({id:id,status:result.status});
 }
 if(!/^[a-f0-9]{32}$/.test(data.id)||!row.get(data.id)||row.getValue('sys_created_by')!==owner)return fail(404,'Review unavailable');
 if(data.action==='accept'){
   if(row.getValue('disposition')!=='Ready')return fail(409,'Briefing unavailable');
   row.setValue('disposition','Accepted');row.update();
 }
 response.setBody({state:row.getValue('disposition'),briefing:row.getValue('rationale')||''});
})(request,response);
