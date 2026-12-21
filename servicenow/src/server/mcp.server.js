(function(request,response){
    var msg=request.body.data;
    function reply(result,error){
        var packet={jsonrpc:'2.0',id:msg.id === undefined ? null : msg.id};
        if(error) packet.error=error;
        else packet.result=result;
        response.setStatus(200);
        response.setContentType('application/json');
        response.getStreamWriter().writeString(JSON.stringify(packet));
    }
    var name='x_snc_lp_voice_evaluate';
    if(msg.jsonrpc!=='2.0') return reply(null,{code:-32600,message:'Invalid request'});
    if(msg.id===undefined){response.setStatus(202);return;}
    if(msg.method==='initialize') return reply({protocolVersion:'2025-03-26',capabilities:{tools:{}},serverInfo:{name:name,version:'0.1.0'}});
    if(msg.method==='ping') return reply({});
    if(msg.method==='tools/list') return reply({tools:[{name:name,description:'Evaluate a synthetic scenario without writing records',
        inputSchema:{type:'object',properties:{scenario:{type:'object'}},required:['scenario'],additionalProperties:false},
        annotations:{readOnlyHint:true}}]});
    if(msg.method!=='tools/call') return reply(null,{code:-32601,message:'Unknown method'});
    try {
        if(msg.params.name!==name || JSON.stringify(msg.params.arguments).length>15500) throw Error();
        var value=new DecisionEngine().evaluate(msg.params.arguments.scenario,Date.now());
        return reply({content:[{type:'text',text:JSON.stringify(value)}]});
    } catch(err){return reply(null,{code:-32602,message:'Invalid or unavailable tool input'});}
})(request,response);
