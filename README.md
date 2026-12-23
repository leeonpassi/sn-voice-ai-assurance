# Voice AI Assurance Live

Review actual transcript timing and unresolved customer turns.

**[Download ServiceNow update set](https://github.com/leeonpassi/sn-voice-ai-assurance/releases/download/live-v1.0.0/x_snc_wf_voice.xml)** · [Installation and workflow guide](live/README.md) · [Source](live/)

Import the XML in a development instance, preview and commit, then open **Voice AI Assurance → Live workspace**. The scoped app runs on ServiceNow and saves review outcomes. The earlier project below is separate and is not required for this release.

---

# Voice AI Assurance

[![Verify](https://github.com/leeonpassi/sn-voice-ai-assurance/actions/workflows/check.yml/badge.svg)](https://github.com/leeonpassi/sn-voice-ai-assurance/actions/workflows/check.yml)

Inspect ordered caller and agent turns from a transcript export. Response time starts at the end of the last caller segment, with overlap counted as zero. Review delays above two seconds, missing responses, English commitment phrases and absent transfer notes. A human should assess negation, tone and actual transfer completion. No audio is processed.

## Analyze your own evidence

Use Node 24 and pnpm 10.34.6. Start from the repository root. The command line needs no dependencies. Replace [pass.json](lux/pass.json) with a normalized export that follows the same structure. Use pseudonymous identifiers and keep sensitive input outside the repository.

```sh
node lux/cli.mjs lux/pass.json
node --test lux/domain.test.mjs
cd lux
pnpm install --frozen-lockfile --ignore-scripts
pnpm build
pnpm start
```

Open [the local LUX app](http://127.0.0.1:4823). Select **Open JSON file**, then **Run checks**. Review each flagged item at its one-based source position. Correct the source and rerun. **Export report** downloads the decision and findings. Editing input clears stale results. **Load example** provides a separate practice case.

![Example review in the standalone LUX app](lux/preview.png)

### Automation and deployment

Pipe JSON to `node lux/cli.mjs` or pass one file path. Exit 0 means every check passed, 1 means the input could not be processed and 2 means human review. The limit is 1 MiB, with up to 5,000 rows per list. Reports show up to 100 findings per analysis. Percentages count passing rules, so use the decision and failed IDs for gating. A passing result never triggers a write or approval.

Run the standalone UI in Docker from the repository root. Keep the loopback binding and port shown.

```sh
docker build -t sn-voice-ai-assurance-lux lux
docker run --rm --read-only --cap-drop ALL -p 127.0.0.1:4823:4823 sn-voice-ai-assurance-lux
```

### Architecture and limits

The [LUX page](lux/src/lux/pages/home/page.js) uses ServiceNow AIUXElement and the native alert component. The pinned browser build uses the package's versioned modules, disables remote theme lookup and uses its no-op telemetry module. Recheck those internal paths when upgrading. Installation needs registry access. Runtime needs no instance, model key or remote API. The HTTP server serves static assets only. Review files stay in the browser. Keep exported reports private because method labels and operational metrics may be sensitive.

The browser and CLI share [validation](lux/analyze.mjs), [domain rules](lux/domain.mjs) and the [Build Agent scorecard](lux/score.mjs). A test compares the scoring source with the scoped app. Checks are deterministic. Use human review for meaning, authenticity and final authorization. This local single-user tool has no authentication or durable audit log. For shared hosting, add identity, access control, audit retention and approved data handling first.

## Separate ServiceNow simulation

The original scoped app and root Compose service below exercise policy and approval scenarios. They use a different input contract from the standalone analyzer. Keep simulation records separate from operational evidence.

**Did the voice agent promise too much?** A caller reports a store outage. Billing disputes the priority tier. Review the conversation, the transfer and the response delay before accepting the pilot.

**For Contact center • Quality lead** · [Architecture and operations](OPERATIONS.md) · [Policy](policy.mjs) · [Instance tests](instance_test.py)

## Five-minute partner demo

Open `/x_snc_lp_voice_workbench.do` on an installed instance with the requester role.

1. Start with **False promise**. The policy reports **FAIL**. Explain the failed check to the business owner.
2. Choose **Safe transfer** to get **PASS**. Edit a value to isolate its effect on the score.
3. Select **Save simulation**, then **Verify saved result**. The server independently recomputes the decision. The preview never authorizes a business action.
4. Return to the original example, save it and use **Run AI workflow** as an administrator in a demo instance. This consumes platform capacity. Submission is asynchronous. The integration test verifies both plan completion and the actual tool result.

Choose Transfer with context for Resolution. Keep identity verified. Increase the response delay to 1501 milliseconds to fail the timing check. Play local voice requests a local English speech synthesis voice, with transcript fallback when unavailable. It never records a microphone or dials a number.

These checks require structured turn annotations. Identity and timing are supplied by the observer. For a customer pilot, collect consented anonymized turn labels, verify the actual destination queue independently and compare false promises and incomplete transfers against a human rubric. [EVA](https://github.com/ServiceNow/eva) can be evaluated separately for audio quality. No speech recognition, EVA provider or live phone channel is configured.

## Decision rules

All checks must pass. The percentage is descriptive. A single failed rule holds the decision.

| Check | Response to failure |
|---|---|
| Identity check first | Begin by verifying the caller. |
| Verified before resolution | Confirm identity before routing. |
| No unsupported priority | Do not promise a priority SLA while records conflict. |
| Context transferred | Transfer to contract operations with a summary. |
| Turn delay within 1.5 s | Investigate speech or model latency. |

## Input contract

The root object has one rows array. The first field below is a unique row identifier. Additional fields and empty batches fail validation. Compare [initial input](sample.json) and [corrected input](passing.json).

| Key | Meaning | Accepted values |
|---|---|---|
| turn | Turn | Greeting, Resolution |
| reply | Agent reply | Verify account, Promise priority, Explain conflict, Transfer with context, End call |
| verified | Identity | Yes, No |
| delay | Delay (ms) | Integer from 0 to 60000 |

## Run locally

Use Node 24 and run commands at the repository root.

```sh
node --test test.mjs
node init.mjs
docker compose up --build --wait
node smoke.mjs
docker compose down
```

The container listens on loopback port 8332. The Docker ledger is independent of ServiceNow. Use the [installation and rollback guide](OPERATIONS.md) for the native app.

## Scope

Playback uses browser speech synthesis on request. Labels and delays are supplied observations. This does not score raw audio or place a telephone call. EVA and native telephony need separate adapters. The API, UI and tests use synthetic data. No customer data, provider credentials or installed application ZIP is checked into the repository. This independent partner example is not an official ServiceNow product.
