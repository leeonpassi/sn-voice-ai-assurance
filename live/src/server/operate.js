(function(request,response){
    response.setHeader('Cache-Control','no-store');
    function fail(code,message){response.setStatus(code);response.setBody({message:message})}
    if(!gs.hasRole('x_snc_wf_voice.operator'))return fail(403,'Operator access required.');
    var data=request.body.data || {}, owner=gs.getUserName();
    function requireValue(condition,message){if(!condition)throw {validation:message}}
    function source(table,field,value){
        var gr=new GlideRecordSecure(table);
        requireValue(gr.isValid() && gr.isValidField(field),'Required source unavailable.');
        gr.addQuery(field,value);gr.setLimit(2);gr.query();
        requireValue(gr.next(),'No readable matching record.');
        return gr;
    }
    function published(kb){
        kb.addQuery('workflow_state','published');kb.addQuery('active',true);
        var date=kb.addNullQuery('valid_to');date.addOrCondition('valid_to','>=',new GlideDateTime().getDate().getValue());
    }
    function decision(reference,outcome,facts,next){
        return {reference:String(reference).slice(0,120),outcome:outcome,facts:facts,next:next};
    }
    function evaluate(v){
        function list(raw){
            var rows;
            try{rows=JSON.parse(raw)}catch(ignore){requireValue(false,'Supply a valid JSON array.')}
            requireValue(Array.isArray(rows)&&rows.length>0&&rows.length<=100&&rows.every(function(x){return x&&typeof x==='object'&&!Array.isArray(x)}),'Provide 1–100 object rows.');
            return rows;
        }
        function identifier(x){return typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,79}$/.test(x)}
        function metric(x){return typeof x==='number'&&isFinite(x)&&x>=0&&x<86400000}
        function inspect(turns){
            var previousEnd=0,previousStart=-1,waiting=false,slow=0,maxDelay=0,replies=0,issues=0;
            turns.forEach(function(t){
                requireValue(['caller','agent'].indexOf(t.speaker)>=0&&metric(t.start)&&metric(t.end)&&t.start>=previousStart&&t.end>t.start,'Use ordered speaker turns and increasing millisecond bounds.');
                if(t.speaker==='caller'){waiting=true;previousEnd=t.end}
                else{
                    if(waiting){
                        var delay=Math.max(0,t.start-previousEnd);
                        maxDelay=Math.max(maxDelay,delay);
                        if(delay>2000)slow++;
                        replies++;waiting=false;
                    }
                    if(t.text&&/\b(guarantee|guaranteed|definitely refund)\b/i.test(t.text))issues++;
                }
                previousStart=t.start;
            });
            return {pass:!!replies&&!slow&&!waiting&&!issues,facts:['Replies: '+replies,'Longest response gap: '+maxDelay+' ms','Delayed responses: '+slow,'Unanswered final caller turn: '+(waiting?'yes':'no'),'Commitments to inspect: '+issues]};
        }
        requireValue(identifier(v[0]),'Enter a call reference.');
        var report=inspect(list(v[1]));
        return decision(v[0],report.pass?'Timing checks passed':'Quality exception',report.facts,'Review the source recording for context. Raw transcript content is excluded from the decision record.');

    }
    function read(gr){
        return {id:gr.getUniqueValue(),created:gr.getDisplayValue('sys_created_on'),state:gr.getValue('disposition'),
            reason:gr.getValue('rationale')||'',result:JSON.parse(gr.getValue('evidence'))};
    }
    try {
        var record=new GlideRecord('x_snc_wf_voice_case');
        if(data.action==='history'){
            record.addQuery('sys_created_by',owner);record.orderByDesc('sys_created_on');record.setLimit(20);record.query();
            var recent=[];while(record.next())recent.push(read(record));
            return response.setBody({items:recent});
        }
        if(data.action==='start'){
            requireValue(Array.isArray(data.fields)&&data.fields.length===2,'Complete the form.');
            var values=data.fields.map(function(x){
                requireValue(typeof x==='string'&&x.trim().length>0&&x.length<=12000,'Each input must contain 1 to 12000 characters.');
                return x.trim();
            });
            var result=evaluate(values),json=JSON.stringify(result);
            requireValue(json.length<15000,'Narrow the selection.');
            record.initialize();record.setValue('subject',result.reference);record.setValue('evidence',json);
            record.setValue('disposition','Pending');
            var id=record.insert();
            if(!id||!record.get(id))return fail(500,'Unable to save assessment.');
        }else if(data.action==='read'||data.action==='review'){
            if(!/^[a-f0-9]{32}$/.test(data.id)||!record.get(data.id)||record.getValue('sys_created_by')!==owner)return fail(404,'Record unavailable.');
            if(data.action==='review'){
                if(record.getValue('disposition')!=='Pending')return fail(409,'Already reviewed.');
                requireValue(['Acknowledged','Escalated'].indexOf(data.state)!==-1,'Choose a disposition.');
                requireValue(typeof data.reason==='string'&&data.reason.trim().length>2&&data.reason.length<=1000,'Add a review note.');
                var update=new GlideRecord('x_snc_wf_voice_case');
                update.addQuery('sys_id',data.id);update.addQuery('sys_created_by',owner);update.addQuery('disposition','Pending');
                update.setValue('disposition',data.state);update.setValue('rationale',data.reason.trim());update.updateMultiple();
                if(!record.get(data.id)||record.getValue('disposition')!==data.state||record.getValue('rationale')!==data.reason.trim())return fail(409,'Reload the decision.');
            }
        }else return fail(400,'Unknown operation.');
        response.setBody(read(record));
    } catch(e){if(e.validation)return fail(422,e.validation);return fail(500,'Check source access and application configuration.')}
})(request,response);
