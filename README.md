# Voice AI Assurance · Now Assist

**Contact center supervisor** — A supervisor is choosing a call for coaching. Open a call and follow the event durations from the voice platform. Ask which moment deserves attention.

[Download the update set](https://github.com/leeonpassi/sn-voice-ai-assurance/releases/download/agentic-v2.0.0/x_snc_ai_voice.xml) · [SHA-256](https://github.com/leeonpassi/sn-voice-ai-assurance/releases/download/agentic-v2.0.0/SHA256SUMS)

## Your workflow

Open **Voice AI Assurance AI → Agent workspace**. Identify a specific call event worth coaching and distinguish tool latency from caller wait time. The native AI agent reads evidence from ServiceNow and stores a briefing for human review.

[Install and run](agentic/README.md) · [Agent and tools](agentic/src/fluent/workflow.now.ts) · [Workspace](agentic/src/client/page.js)

**Required data** — Voice analytics linked to an interaction. The latest update set uses its own scope and replaces the manual assessment experience for new installations. Earlier versions remain separate.
