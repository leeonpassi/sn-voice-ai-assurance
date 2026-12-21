(function(request,response){
    response.setHeader('Cache-Control','no-store');
    try {
        var body = request.body.data;
        if (!gs.hasRole('x_snc_lp_voice.requester') || typeof body.run_id !== 'string' ||
            !/^[a-f0-9]{32}$/.test(body.run_id) || Object.keys(body).length !== 1) throw Error('invalid');
        var summary = new DecisionLookup().lookup(body.run_id);
        if (summary === 'UNAVAILABLE') throw Error('denied');
        response.setBody(summary);
    } catch (e) {
        response.setStatus(404);
        response.setBody({error:'unavailable'});
    }
})(request,response);
