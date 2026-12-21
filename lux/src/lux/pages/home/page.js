import { html, css } from "lit";
import { AIUXElement } from "@servicenow/aiux/aiux-components-core";
import { i18n } from "@servicenow/aiux/aiux-services";
import "@servicenow/aiux/aiux-components-alert";
import { title, example, purpose, guide } from "../../../../domain.mjs";
import { evaluate, maxBytes } from "../../../../analyze.mjs";
const msg = (s) => i18n.getMessage(s);
class Review extends AIUXElement {
  static styles = css`
    :host {
      display: block;
      color: #102e38;
      font:
        16px/1.5 system-ui,
        sans-serif;
    }
    * {
      box-sizing: border-box;
    }
    header {
      background: #092e38;
      color: white;
    }
    nav,
    main {
      width: min(1130px, 92%);
      margin: auto;
    }
    nav,
    .row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }
    nav {
      padding: 18px 0;
      font-size: 14px;
    }
    nav strong {
      letter-spacing: 2px;
      color: #9cf4c9;
    }
    main {
      padding: 36px 0;
    }
    h1 {
      font-size: clamp(28px, 4vw, 44px);
      letter-spacing: -1.4px;
      line-height: 1.15;
      margin: 0;
    }
    p {
      margin: 12px 0 20px;
      color: #455e68;
      max-width: 76ch;
    }
    .grid {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      gap: 20px;
      align-items: start;
      margin-top: 30px;
    }
    section {
      background: white;
      border-radius: 16px;
      padding: clamp(16px, 2vw, 28px);
      border: 1px solid #d6e1e5;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    h2 {
      font-size: 20px;
      margin: 0;
    }
    small,
    label {
      display: block;
      font-weight: 650;
      font-size: 14px;
    }
    button {
      background: #fff;
      color: #095e58;
      border: 1px solid #8aa9a7;
      border-radius: 8px;
      padding: 10px 15px;
      cursor: pointer;
      font: 600 15px system-ui;
      min-height: 44px;
    }
    button:hover {
      background: #e0f4ef;
    }
    button.primary {
      background: #00685b;
      color: white;
      border-color: #00685b;
    }
    button.primary:hover {
      background: #00443c;
    }
    :focus-visible {
      outline: 3px solid #285ace;
      outline-offset: 3px;
    }
    textarea {
      width: 100%;
      height: 250px;
      resize: vertical;
      border: 1px solid #9bafb8;
      border-radius: 8px;
      font: 14px/1.55 monospace;
      color: inherit;
      background: #f7fafb;
      padding: 14px;
      margin: 7px 0 14px;
    }
    label {
      margin-top: 18px;
    }
    .status {
      padding: 16px;
      background: #e0f6ee;
      color: #005c48;
      border-radius: 10px;
      margin: 18px 0;
      font-size: 19px;
      font-weight: bold;
    }
    .warn {
      background: #fff0d9;
      color: #804100;
    }
    dl {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    dl div {
      padding: 12px;
      background: #f2f6f8;
      border-radius: 10px;
      min-width: 0;
    }
    dt {
      font-size: 14px;
    }
    dd {
      font-size: 24px;
      font-weight: 650;
      margin: 0;
    }
    .check {
      border-bottom: 1px solid #dbe4e5;
      padding: 7px 0;
      text-transform: capitalize;
    }
    ol {
      padding-left: 22px;
    }
    li {
      padding: 6px 0;
    }
    aiux-alert-message {
      display: block;
      margin: 16px 0;
      color: #962b24;
    }
    @media (max-width: 760px) {
      .grid {
        grid-template-columns: 1fr;
      }
      main {
        padding: 22px 0;
      }
      textarea {
        height: 185px;
      }
    }
  `;
  text = "";
  revision = 0;
  change(text, error = "", source = "Your input") {
    this.revision++;
    this.text = text;
    this.error = error;
    this.result = null;
    this.source = source;
    this.requestUpdate();
  }
  async read(e) {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = "";
    const version = ++this.revision;
    if (file.size > maxBytes) return this.change("", "File exceeds 1 MiB.");
    try {
      const text = await file.text();
      if (version === this.revision) this.change(text);
    } catch {
      if (version === this.revision) this.change("", "Cannot read file.");
    }
  }
  async run() {
    try {
      this.result = { ...evaluate(this.text), source: this.source };
      this.error = "";
    } catch (e) {
      this.error = e.message;
      this.result = null;
    }
    this.requestUpdate();
    await this.updateComplete;
    this.renderRoot.querySelector(this.error ? "textarea" : "#result").focus();
  }
  download() {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify(this.result, null, 2)], {
        type: "application/json",
      }),
    );
    link.download = title.replaceAll(" ", "-") + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
  render() {
    const r = this.result;
    return html`<header>
        <nav>
          <strong>PARTNER / AI</strong
          ><span>● &nbsp; ${msg("Local analysis")}</span>
        </nav>
      </header>
      <main>
        <h1>${msg(title)}</h1>
        <p>${msg(purpose)}</p>
        <div class="grid">
          <section>
            <h2>${msg("1 · Prepare evidence")}</h2>
            <p>${msg(guide)}</p>
            <div class="row">
              <input hidden type="file" accept=".json" @change=${this.read} />
              <button
                @click=${() => this.renderRoot.querySelector("input").click()}
              >
                ${msg("Open JSON file")}
              </button>
              <button
                @click=${() =>
                  this.change(JSON.stringify(example, null, 2), "", "Example")}
              >
                ${msg("Load example")}
              </button>
            </div>
            <label for="data">${msg("JSON input · up to 1 MiB")}</label>
            <textarea
              id="data"
              spellcheck="false"
              autocomplete="off"
              placeholder=${msg("Paste your records here")}
              .value=${this.text}
              @input=${(e) =>
                this.change(
                  e.target.value,
                  "",
                  this.source?.includes("xample")
                    ? "Edited example"
                    : "Your input",
                )}
            ></textarea>
            ${this.error
              ? html`<div role="alert">
                  <aiux-alert-message
                    type="error"
                    .dismissible=${false}
                    message=${msg(this.error)}
                  ></aiux-alert-message>
                </div>`
              : ""}
            <div class="row">
              <button class="primary" @click=${this.run}>
                ${msg("Run checks")}</button
              ><button @click=${() => this.change("")}>${msg("Clear")}</button>
            </div>
          </section>
          <section id="result" tabindex="-1" aria-live="polite">
            <h2>${msg("2 · Review findings")}</h2>
            ${r
              ? html`<div class="status ${r.failedIds.length ? "warn" : ""}">
                    ${msg(r.decision)} · ${r.passed}/${r.total}
                  </div>
                  <small
                    >${msg(r.source)} · ${r.issueCount}
                    ${msg(r.issueCount === 1 ? "finding" : "findings")}</small
                  >
                  <dl>
                    ${Object.entries(r.metrics).map(
                      ([k, v]) =>
                        html`<div>
                          <dt>${k}</dt>
                          <dd>${v ?? "—"}</dd>
                        </div>`,
                    )}
                  </dl>
                  ${Object.entries(r.checks).map(
                    ([name, passed]) =>
                      html`<div class="row check">
                        <span>${name}</span
                        ><strong
                          >${passed ? msg("Pass") : msg("Review")}</strong
                        >
                      </div>`,
                  )}
                  <ol>
                    ${r.issues.map((x) => html`<li>${x}</li>`)}
                  </ol>
                  ${r.issueCount > 100
                    ? msg("Showing first 100 findings.")
                    : ""}
                  <button @click=${this.download}>
                    ${msg("Export report")}
                  </button>`
              : html`<p>
                  ${msg(
                    "Open a file or paste records, then run checks to see which items need attention.",
                  )}
                </p>`}
            <p>
              ${msg(
                "Data stays in this tab. Export a report before clearing. No records are changed in ServiceNow.",
              )}
            </p>
          </section>
        </div>
      </main>`;
  }
}
customElements.define("lp-review", Review);
