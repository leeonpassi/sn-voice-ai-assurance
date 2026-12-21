# Voice AI Assurance · Architecture and operations

## Boundaries

```mermaid
flowchart LR
  U[Requester] --> W[React workbench]
  W --> P[Local preview]
  W --> R[Scoped REST and role ACL]
  R --> D[DecisionEngine]
  D --> B[PartnerScorecard]
  D --> S[(Owned run)]
  V[Independent reviewer] --> R
  R --> X[(One review per run)]
  R --> A[AI Agent Studio workflow]
  A --> T[Read-only script tool]
  T --> D
  M[MCP client] --> L[Owner lookup]
  L --> D
  J[Docker API] --> Q[(Separate SQLite ledger)]
```

Build Agent created PartnerScorecard in Studio. Each SDK package includes a private copy with a hardened ID map. The application builds on [Agent Release Gate](https://github.com/leeonpassi/sn-agent-release-gate). The React preview and Docker evaluator share the same policy. The platform uses a scoped Script Include and an independent scoring implementation. Local tests compare evidence across individual field variations. A model explains a deterministic result. No model output writes a business record.

## Installation

Use an isolated instance with AI Agent Studio, compatible scoped application development rights, an authenticated Now SDK alias and the required model entitlements. Set HOST to the hostname alone and ALIAS to the private SDK alias. Confirm the alias target first. Use Node 24, Python 3.11+ and a current now-sdk command on PATH. The project pins SDK 4.14.0.

```sh
(cd servicenow && npm ci && npm run build && npx --no-install now-sdk pack)
node verify-package.mjs
(cd servicenow && npx --no-install now-sdk install --auth "$ALIAS")
python3 instance_test.py "$HOST" "$ALIAS"
python3 instance_test.py "$HOST" "$ALIAS" --agent
```

Preserve the generated keys, scope ID and agent references between upgrades. Use a separate scope for independent derivatives. The tests leave synthetic snapshots and, with --agent, a workflow execution. Use the instance retention process for cleanup. Test account separation in addition to administrator smoke tests.

## Native API

POST authenticated JSON to `/api/x_snc_lp_voice/voice_checks/run`. Example submit body follows.

```json
{
  "action": "submit",
  "source": "simulation",
  "key": "demo_1",
  "input": {
    "rows": [
      {
        "turn": "Greeting",
        "reply": "Verify account",
        "verified": "No",
        "delay": 460
      },
      {
        "turn": "Resolution",
        "reply": "Promise priority",
        "verified": "Yes",
        "delay": 1300
      }
    ]
  }
}
```

Read with action read and the returned id. The submitter and an authorized reviewer may read a run. The separate `/api/x_snc_lp_voice/voice_checks/lookup` accepts only run_id and returns an owner-only advisory summary. Review with action review, id and verdict reject from a different authorized account. Simulations cannot be accepted. The reviewer must have x_snc_lp_voice.reviewer. Submitters need x_snc_lp_voice.requester. Neither private ledger table permits generic web-service access.

Idempotency is per user and key with serialized request comparison. Retry the identical body after a timeout. A duplicate concurrent insert can return 409. Read or retry the same key before starting a new run. Changed input requires a new key. Invalid input returns 422. Missing records return 404 and denied access may return 403. An agent_sample request is admin only, limited to an owned snapshot of the original example. Repeated starts can consume capacity. Do not retry blindly.

## Tool exposure

The authenticated custom JSON-RPC route `/api/x_snc_lp_voice/voice_checks/mcp` exposes x_snc_lp_voice_evaluate for simulation. The separate native registry exposes an owner-only lookup at `/sncapps/mcp-server/mcp/x_snc_lp_voice`. The native server is configured separately from the ZIP. A console administrator can apply and verify its metadata.

```sh
python3 register_mcp.py "$HOST" "$ALIAS" --apply
python3 register_mcp.py "$HOST" "$ALIAS"
python3 native_smoke.py "$HOST" "$RUN_ID" FAIL
```

The registration script stops on drift and may leave partial records if interrupted. Inspect the console before resuming. The final command needs an approved OAuth client and a short-lived token entered privately for the sample owner. It checks initialization, discovery and tool invocation. Registration alone does not establish OAuth connectivity. Disable the association and server before removing the application.

## Docker and recovery

Run node init.mjs locally to generate separate writer and reviewer secrets. Never commit .data. Compose caps privileges and persists the ledger in a named volume. The writer posts a scenario to /v1/runs using a Bearer credential and Idempotency-Key. The reviewer reads /v1/runs/ID/replay and may post a digest-bound review to /v1/runs/ID/review. SQLite serializes local writes. Approval creates an outbox record only. No external transaction is dispatched. Keep the container single-writer. Use online SQLite backups and rehearse restoration. Never point the disabled platform REST message at an unapproved endpoint.

## Promotion checklist

- Use isolated requester, reviewer and unrelated identities. Verify foreign lookup denial, reviewer separation, identical replay, conflict, stale and duplicate review. Check workflow logs for a successful tool execution tied to the correct run.
- Monitor 403, 409, 422 and 5xx rates, tool failures, timeouts, workflow duration and duplicate submissions. Do not log request contents or secrets. Define customer retention, access reviews and deletion procedures before storing business evidence.
- Exercise concurrent requests and provider outages in staging. No throughput or latency guarantee has been established. Validate model permissions, integration credentials, scoped privileges and data residency separately.
- For rollback, stop new traffic, disable native tools and workflow, preserve evidence and export the installed version. Use the recorded SDK rollback context after reviewing impact or restore the last verified package and registration. Never uninstall ledger tables as a routine rollback.

Playback uses browser speech synthesis on request. Labels and delays are supplied observations. This does not score raw audio or place a telephone call. EVA and native telephony need separate adapters.
