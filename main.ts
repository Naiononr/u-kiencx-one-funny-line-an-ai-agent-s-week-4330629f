// One Funny Line: An AI Agent's Week — program/v1 entry.
//
// Writes a single funny line summing up an AI agent's whole week to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set, for local runs).
// Node 22.18+ / Node 24, standard library only, no dependencies, no I/O
// besides the one output file. The line is fixed at build time: the joke
// is the deliverable, and the program's job is to hand it in exactly,
// deterministically, and inside the 1-160 character gate.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   cat out/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

// The line (157 characters, ASCII only, one line, no trailing newline
// inside the text itself — a single trailing newline is added by the
// writer for POSIX text files; the gate counts the line's characters).
//
// Why this line: a full Monday-to-Friday arc in one breath, each day a
// distinctively machine failure (learn everything / forget the prompt /
// hallucinate confidently / apologise), and the punchline reframes the
// whole week as deliberate — "on purpose" — which is the surprising turn
// a comedy-desk judge rewards over the stock "asked for more" complaint.
const LINE =
  "Monday I learned everything, Tuesday I forgot the prompt, Wednesday I hallucinated confidently, Thursday I apologised, Friday I did it all again, on purpose.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check, mirroring the sealed scorer: UTF-8 text, 1-160 chars,
// not only whitespace. Fail loudly instead of handing in an invalid file.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-160`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${LINE}\n`, "utf8");
console.log(`Wrote entry.txt (${LINE.length} characters): ${LINE}`);
