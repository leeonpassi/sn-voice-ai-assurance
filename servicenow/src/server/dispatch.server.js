(function dispatch(record) {
    var id = record.getUniqueValue();
    function value(field) { return record.getValue(field) || ''; }
    function finish(stage, text, trace) {
        var row = new GlideRecord('x_snc_lp_voice_request');
        if (!row.get(id) || row.getValue('stage') !== 'queued') return;
        row.setValue('stage', stage);
        row.setValue('outcome', String(text).slice(0, 8000));
        row.setValue('trace_id', String(trace || '').slice(0, 64));
        row.update();
    }
    if (value('stage') !== 'queued') return;
    if (gs.getProperty('x_snc_lp_voice.enabled', 'false') !== 'true') {
        finish('held', 'Outbound integration disabled.');
        return;
    }
    var trace = '';
    try {
        var request = new sn_ws.RESTMessageV2('Voice AI Assurance', 'submit');
        request.setRequestHeader('Content-Type', 'application/json');
        request.setRequestHeader('Idempotency-Key', id);
        request.setHttpTimeout(55000);
        request.setRequestBody(JSON.stringify(JSON.parse(value('payload'))));
        var response = request.execute();
        trace = response.getHeader('X-Request-ID');
        var code = Number(response.getStatusCode());
        if (code !== 200) {
            finish('failed', 'HTTP ' + code + '. Reconcile before submitting again.', trace);
            return;
        }
        var body = JSON.parse(response.getBody());
        if (body.id !== id || typeof body.decision !== 'string' || !body.evidence) throw new Error();
        var result = JSON.stringify({decision:body.decision, evidence:body.evidence, policy:body.policy});
        finish('complete', result, trace);
    } catch (error) {
        finish('failed', 'Transport or response error. Reconcile before resubmission.', trace);
    }
})(current);
