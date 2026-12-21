var DecisionLookup = Class.create();
DecisionLookup.prototype = {
    initialize: function () {},

    // Read-only: returns the stored decision summary for the caller's own run, or 'UNAVAILABLE'.
    lookup: function (runId) {
        var UNAVAILABLE = 'UNAVAILABLE';
        try {
            if (!gs.hasRole('x_snc_lp_voice.requester')) return UNAVAILABLE;

            var id = runId == null ? '' : String(runId);
            if (!/^[0-9a-f]{32}$/.test(id)) return UNAVAILABLE;

            // Direct table reads are denied. Reuse the ledger's role and owner checks.
            var run = new DecisionEngine().read(id);
            if (!run.own) return UNAVAILABLE;
            var result = run.result;
            var decision = result && result.decision;
            return typeof decision === 'string' && decision.length ?
                {decision:decision,source:result.source,advisory:true} : UNAVAILABLE;
        } catch (e) {
            return UNAVAILABLE;
        }
    },

    type: 'DecisionLookup'
};
