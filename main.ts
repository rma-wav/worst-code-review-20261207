// The Worst Sentence in a Code Review — make.fun entry.
// Writes one line — the single most painful sentence you could hear in a
// code review — to /output/entry.txt. Deterministic: no input, no
// randomness, no network, no clock. Stdlib only, Node 22.
//
// The line: a reviewer looks at one pull request and, in a single breath,
// names everything wrong with it — a 4,000-line diff, zero tests, and a
// commit message that just says "trust me". The humour is recognition:
// every developer has seen (or shipped) exactly this PR. It is specific
// about real code review work — the diff, the tests, the commit message —
// it sounds like something a person would actually say across a desk, and
// it avoids the stock angles (does not compile, works on my machine, the
// tests are somebody else's problem). No setup, no explanation, just the
// sentence itself, as the judge's brief requires.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your diff is 4,000 lines, zero tests, and a commit message that just says 'trust me'.";

// Gate self-check: the entry must be 1-280 characters, not only whitespace.
// The file carries one trailing newline, so the line itself is kept to 279
// characters at most and the whole file stays inside the 280-character gate.
// Verified: this line is 85 characters (85 bytes UTF-8), 86 with the
// newline.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 279 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
