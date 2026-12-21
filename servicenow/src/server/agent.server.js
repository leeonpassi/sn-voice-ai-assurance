(function(inputs) {
    try {
        if (typeof inputs.scenario !== 'string' || inputs.scenario.length > 15500) throw Error();
        return new DecisionEngine().evaluate(JSON.parse(inputs.scenario), Date.now());
    } catch (err) { return {error:'Invalid or unauthorized scenario'}; }
})(inputs);
