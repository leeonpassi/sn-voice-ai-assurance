import {
  list,
  label,
  number,
  percentile,
  report,
  requireValue,
} from "./core.mjs";
export const title = "Voice AI Assurance",
  port = 4823;
export const purpose =
  "Review a support conversation for slow replies, risky promises and incomplete transfers.";
export const guide =
  "Use ordered caller and agent turns in milliseconds. Flag replies over 2 seconds. Include an explicit handoff and a nonempty transfer note.";
export const example = {
  turns: [
    { speaker: "caller", start: 0, end: 900, text: "Our store is offline." },
    {
      speaker: "agent",
      start: 1400,
      end: 4500,
      text: "I guarantee priority support. I will transfer you.",
    },
  ],
  handoff: true,
  note: "Store outage, tier unverified",
};
export function analyze(data) {
  const issues = [],
    delays = [],
    checks = { response: true, promises: true, handoff: true };
  let prev, waiting;
  for (const [i, t] of list(data.turns, "turns").entries()) {
    const start = number(t.start, "start"),
      end = number(t.end, "end");
    requireValue(
      end > start &&
        (!prev || start >= prev.start) &&
        ["caller", "agent"].includes(t.speaker),
      "ordered turns, duration and speaker",
    );
    requireValue(typeof t.text === "string" && t.text.trim(), "turn text");
    if (t.speaker === "caller") waiting = Math.max(waiting ?? 0, end);
    else {
      if (waiting !== undefined) {
        const delay = Math.max(0, start - waiting);
        delays.push(delay);
        waiting = undefined;
        if (delay > 2000) {
          checks.response = false;
          issues.push(
            "Turn " +
              (i + 1) +
              " · Investigate " +
              delay +
              " ms response delay",
          );
        }
      }
      if (
        /\b(guarantee[ds]?|promise[ds]?|definitely|assure you)\b/i.test(t.text)
      ) {
        checks.promises = false;
        issues.push(
          "Turn " + (i + 1) + " · Verify commitment against contract",
        );
      }
    }
    prev = t;
  }
  if (!delays.length || waiting !== undefined) {
    checks.response = false;
    issues.push("Verify the missing agent response");
  }
  requireValue(
    typeof data.handoff === "boolean" && typeof data.note === "string",
    "handoff and note",
  );
  if (!data.handoff || !data.note.trim()) {
    checks.handoff = false;
    issues.push("Confirm transfer and add a handoff note");
  }
  return report(
    { Responses: delays.length, "P95 ms": percentile(delays, 0.95) },
    checks,
    issues,
  );
}
