import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { evaluate, maxBytes } from "./analyze.mjs";
import { example, analyze } from "./domain.mjs";
const file = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
const good = () => JSON.parse(file("pass.json"));
test("Build Agent policy source matches scoped version", () => {
  assert.ok(
    file("score.mjs").includes(
      file("../servicenow/src/server/scorecard.server.js").trim(),
    ),
  );
});
test("example needs review and independent fixture passes", () => {
  assert.ok(analyze(example).failedIds.length);
  assert.equal(analyze(good()).percent, 100);
});
test("reject malformed or oversized evidence", () => {
  for (const input of ["{", "{}", "null", " ".repeat(maxBytes + 1)])
    assert.throws(() => evaluate(input));
});
test("p95 threshold, transfer and privacy", () => {
  const x = good();
  x.turns[1].start = 2900;
  assert.equal(analyze(x).percent, 100);
  x.turns[1].start++;
  x.note = "";
  assert.deepEqual(analyze(x).failedIds, ["response", "handoff"]);
  assert.ok(!JSON.stringify(analyze(x)).includes(x.turns[0].text));
});
