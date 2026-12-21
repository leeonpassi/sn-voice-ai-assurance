import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { evaluate, fields, policy } from "./policy.js";
import sample from "./sample.json";
import guide from "./guide.json";
import { css } from "./styles.js";
import Special from "./special.jsx";

async function request(body) {
  const response = await fetch(guide.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-UserToken": window.g_ck },
    body: JSON.stringify(body),
  });
  if (!response.ok)
    throw Error(
      "ServiceNow returned " +
        response.status +
        ". Check your role and try again.",
    );
  return (await response.json()).result;
}
function App() {
  const [input, update] = useState(sample),
    [busy, setBusy] = useState(false),
    [message, show] = useState(""),
    [saved, record] = useState(null);
  const [key, setKey] = useState(() => crypto.randomUUID());
  function select(next) {
    record(null);
    show("");
    update(next);
    setKey(crypto.randomUUID());
  }
  const result = evaluate(input),
    { score, checks } = result.evidence;
  const rowKey = Object.keys(fields)[0];
  const same = (value) => JSON.stringify(value) === JSON.stringify(input);
  async function persist(action) {
    setBusy(true);
    try {
      if (action === "agent_sample") {
        const answer = await request({ action, id: saved.id });
        show(
          answer.execution?.status === "success"
            ? "Workflow submitted. Check the execution plan in AI Agent Studio."
            : "Submission unconfirmed. Verify permissions and execution status.",
        );
      } else {
        const run = await request(
          action === "read"
            ? { action, id: saved.id }
            : { action, input, key, source: "simulation" },
        );
        if (
          run.result.decision !== result.decision ||
          run.result.evidence.score.percent !== score.percent
        )
          throw Error(
            "Policy drift. Pause review and compare installed versions.",
          );
        record(run);
        show("Verified on ServiceNow · " + run.verdict + " · " + run.id);
      }
    } catch (e) {
      show(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main style={{ "--accent": guide.accent }}>
      <style>{css}</style>
      <header>
        <div className="wrap spread">
          <b>◈ &nbsp; Partner lab &nbsp; / &nbsp; {guide.title}</b>
          <span>● &nbsp; Simulation</span>
        </div>
      </header>
      <div className="wrap">
        <div className="intro">
          <small>{guide.role}</small>
          <h1>{guide.question}</h1>
          <p>{guide.story}</p>
        </div>
        <div className="spread bar">
          <div className="line">
            {[sample, guide.good].map((item, i) => (
              <button
                key={i}
                disabled={busy}
                aria-pressed={same(item)}
                onClick={() => select(item)}
              >
                {guide.labels[i]}
              </button>
            ))}
          </div>
          <span>Changes are evaluated instantly</span>
        </div>
        <div className="grid">
          <div>
            <section>
              <h2>Review the evidence</h2>
              <p>Choose an example or edit the observations below.</p>
              <fieldset disabled={busy}>
                {input.rows.map((row, i) => (
                  <div className="item" key={i}>
                    <b>{row[rowKey]}</b>
                    <div className="form">
                      {Object.keys(fields)
                        .slice(1)
                        .map((field) => {
                          const [label, range] = fields[field];
                          function change(value) {
                            select({
                              rows: input.rows.map((r, j) =>
                                j === i ? { ...r, [field]: value } : r,
                              ),
                            });
                          }
                          return (
                            <label key={field}>
                              {label}
                              {Array.isArray(range) ? (
                                <select
                                  value={row[field]}
                                  onChange={(e) => change(e.target.value)}
                                >
                                  {range.map((v) => (
                                    <option key={v}>{v}</option>
                                  ))}
                                </select>
                              ) : (
                                <input
                                  type="number"
                                  min="0"
                                  max={range}
                                  value={row[field]}
                                  onChange={(e) => {
                                    const v = Number(e.target.value);
                                    if (
                                      Number.isInteger(v) &&
                                      v >= 0 &&
                                      v <= range
                                    )
                                      change(v);
                                  }}
                                />
                              )}
                            </label>
                          );
                        })}
                    </div>
                  </div>
                ))}
              </fieldset>
            </section>
            <section>
              <Special {...{ input, select, request, busy, guide, result }} />
            </section>
          </div>
          <aside>
            <section aria-live="polite">
              <div className="banner">
                <div className="spread">
                  <small>Recommendation</small>
                  <strong className={result.eligible ? "pass" : "fail"}>
                    {result.decision}
                  </strong>
                </div>
                <div className="metric">
                  {score.passed} / {score.total} <span>checks passed</span>
                </div>
                <div className="track">
                  <div style={{ width: score.percent + "%" }} />
                </div>
              </div>
              {checks.map((c) => (
                <div className="check" key={c.id}>
                  <b className={c.passed ? "yes" : "no"}>
                    {c.passed ? "✓" : "!"}
                  </b>
                  <div>
                    {guide.rules[c.id][0]}
                    {!c.passed && <p>{guide.rules[c.id][1]}</p>}
                  </div>
                </div>
              ))}
              <div className="next">
                <small>Next step</small>
                <p>
                  {result.eligible
                    ? "Save the result for independent review. No business action will run."
                    : guide.rules[score.failedIds[0]][1]}
                </p>
              </div>
            </section>
            <section>
              <h2>Decision record</h2>
              <p>Save this synthetic example under your ServiceNow identity.</p>
              <div className="line">
                <button
                  className="primary"
                  disabled={busy}
                  onClick={() => persist(saved ? "read" : "submit")}
                >
                  {busy
                    ? "Working…"
                    : saved
                      ? "Verify saved result"
                      : "Save simulation"}
                </button>
                {saved && same(sample) && (
                  <button
                    disabled={busy}
                    onClick={() => persist("agent_sample")}
                  >
                    Run AI workflow
                  </button>
                )}
              </div>
              <p role="status">{message}</p>
              {saved && same(sample) && (
                <p>
                  Admin only · Runs the original example using platform AI
                  capacity.
                </p>
              )}
            </section>
          </aside>
        </div>
        <footer>
          <b>{policy}</b> · {guide.limits}
        </footer>
      </div>
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
