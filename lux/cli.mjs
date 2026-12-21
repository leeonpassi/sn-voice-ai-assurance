import { createReadStream } from "node:fs";
import { evaluate, maxBytes } from "./analyze.mjs";
try {
  const input = process.argv[2]
    ? createReadStream(process.argv[2])
    : process.stdin;
  const chunks = [];
  let size = 0;
  for await (const chunk of input) {
    if ((size += chunk.length) > maxBytes) throw Error("File exceeds 1 MiB.");
    chunks.push(chunk);
  }
  const result = evaluate(Buffer.concat(chunks).toString());
  console.log(JSON.stringify(result, null, 2));
  if (result.failedIds.length) process.exitCode = 2;
} catch (e) {
  console.error(e.code ? "Cannot read input file." : e.message);
  process.exitCode = 1;
}
