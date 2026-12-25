// Reverse each stdin line by Unicode code point; line order and the
// final newline (or lack of one) stay exactly as they came in.
import { readFileSync } from "node:fs";

const text = readFileSync(0, "utf8");
const flipped = text
  .split("\n")
  .map((line) => {
    const crlf = line.endsWith("\r");
    const body = crlf ? line.slice(0, -1) : line;
    return [...body].reverse().join("") + (crlf ? "\r" : "");
  })
  .join("\n");
process.stdout.write(flipped);
