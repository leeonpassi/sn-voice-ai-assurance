import { score } from "./score.mjs";
export function requireValue(ok, field) {
  if (!ok) throw Error("Check " + field + ".");
}
export function list(value, field, min = 1) {
  requireValue(
    Array.isArray(value) && value.length >= min && value.length <= 5000,
    field + " (expected " + min + " to 5000 entries)",
  );
  return value;
}
export function label(value, field) {
  requireValue(
    typeof value === "string" &&
      value.trim() === value &&
      value.length > 0 &&
      value.length <= 128 &&
      !/[\x00-\x1f]/.test(value),
    field + " (expected short text)",
  );
  return value;
}
export function number(value, field) {
  requireValue(
    Number.isFinite(value) && value >= 0 && value <= 1e12,
    field + " (expected a nonnegative number)",
  );
  return value;
}
export function percentile(values, p) {
  if (!values.length) return null;
  return +[...values]
    .sort((a, b) => a - b)
    [Math.ceil(values.length * p) - 1].toFixed(3);
}
export function report(metrics, checks, issues) {
  const result = score(
    Object.entries(checks).map(([id, passed]) => ({ id, passed })),
  );
  return {
    checks,
    decision: result.failedIds.length ? "Review" : "Checks passed",
    ...result,
    metrics,
    issueCount: issues.length,
    issues: issues.slice(0, 100),
  };
}
