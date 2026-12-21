const Class={create:()=>function(){}}
var PartnerScorecard = Class.create();
PartnerScorecard.prototype = {
    initialize: function () {},

    score: function (checks) {
        var ID_PATTERN = /^[a-z0-9_]{1,48}$/;
        var MAX_CHECKS = 100;

        if (!Array.isArray(checks)) {
            throw new Error('PartnerScorecard.score: checks must be an array');
        }
        if (checks.length === 0) {
            throw new Error('PartnerScorecard.score: checks must not be empty');
        }
        if (checks.length > MAX_CHECKS) {
            throw new Error('PartnerScorecard.score: checks must contain at most ' + MAX_CHECKS + ' items');
        }

        var seen = Object.create(null);
        var passedCount = 0;
        var failedIds = [];

        for (var i = 0; i < checks.length; i++) {
            var check = checks[i];
            if (check === null || typeof check !== 'object' || Array.isArray(check)) {
                throw new Error('PartnerScorecard.score: item ' + i + ' must be an object');
            }
            var id = check.id;
            if (typeof id !== 'string' || !ID_PATTERN.test(id)) {
                throw new Error('PartnerScorecard.score: item ' + i + ' has an invalid id');
            }
            if (Object.prototype.hasOwnProperty.call(seen, id)) {
                throw new Error('PartnerScorecard.score: duplicate id "' + id + '"');
            }
            seen[id] = true;
            if (typeof check.passed !== 'boolean') {
                throw new Error('PartnerScorecard.score: item ' + i + ' passed must be a boolean');
            }

            if (check.passed) {
                passedCount++;
            } else {
                failedIds.push(id);
            }
        }

        var total = checks.length;
        return {
            total: total,
            passed: passedCount,
            failedIds: failedIds,
            percent: Math.round((passedCount / total) * 100)
        };
    },

    type: 'PartnerScorecard'
};

export const score=PartnerScorecard.prototype.score
