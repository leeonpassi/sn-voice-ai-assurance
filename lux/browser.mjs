import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { port, example } from "./domain.mjs";
import { evaluate } from "./analyze.mjs";
const b = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [360, 1280]) {
    const p = await b.newPage({ viewport: { width, height: 850 } });
    const errors = [];
    p.setDefaultTimeout(5000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (e) => {
      if (e.type() === "error") errors.push(e.text());
    });
    p.on("request", (r) => {
      if (!r.url().startsWith("http://127.0.0.1:" + port + "/"))
        errors.push(r.url());
    });
    await p.goto("http://127.0.0.1:" + port);
    const click = (s) => p.getByRole("button", { name: s }).click();
    await click("Load example");
    await click("Run checks");
    await p.locator(".warn").waitFor();
    assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
    const event = p.waitForEvent("download");
    await click("Export report");
    const dl = await event;
    assert.deepEqual(JSON.parse(readFileSync(await dl.path())), {
      ...evaluate(JSON.stringify(example)),
      source: "Example",
    });
    if (width === 1280)
      await p.screenshot({ path: "offline/preview.png", fullPage: true });
    await click("Clear");
    await p.locator("textarea").fill("{");
    await click("Run checks");
    await p.getByText(/Enter valid JSON/).waitFor();
    await p.locator("input").setInputFiles("pass.json");
    await click("Run checks");
    await p.getByText(/Checks passed/).waitFor();
    await p.close();
    assert.deepEqual(errors, []);
    console.log(port, width, "OK");
  }
} finally {
  await b.close();
}
