# Voice AI Assurance

[![Verify](https://github.com/leeonpassi/sn-voice-ai-assurance/actions/workflows/check.yml/badge.svg)](https://github.com/leeonpassi/sn-voice-ai-assurance/actions/workflows/check.yml)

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
