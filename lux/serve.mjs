import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { title, port } from "./domain.mjs";
const script = readFileSync("offline/app.js");
const index =
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>' +
  title +
  '</title><style>body{margin:0;background:#f2f6f8}</style><script type="module" src="/app.js"></script><body><lp-review></lp-review></body></html>';
createServer((req, res) => {
  if (
    req.method === "GET" &&
    req.headers.host === "127.0.0.1:" + port &&
    req.url === "/aiux/assets/core/icons/circle-close.svg"
  ) {
    res
      .writeHead(200, { "Content-Type": "image/svg+xml" })
      .end(
        readFileSync(
          "node_modules/@servicenow/aiux/public/icons/circle-close.svg",
        ),
      );
    return;
  }
  if (
    req.headers.host !== "127.0.0.1:" + port ||
    req.method !== "GET" ||
    !["/", "/app.js"].includes(req.url)
  ) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, {
    "Content-Type":
      req.url === "/"
        ? "text/html; charset=utf-8"
        : "text/javascript; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy":
      "default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
  });
  res.end(req.url === "/" ? index : script);
}).listen(
  port,
  process.env.CONTAINER_LISTEN === "1" ? "0.0.0.0" : "127.0.0.1",
  () => console.log("http://127.0.0.1:" + port),
);
