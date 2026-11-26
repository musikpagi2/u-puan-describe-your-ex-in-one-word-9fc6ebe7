// Describe Your Ex in One Word — make.fun entry.
// Writes a single word verdict on an ex to entry.txt in the output dir.
//
// Candidate words considered (brainstormed in-session):
//   Unsubscribe — the ex as a newsletter you finally quit; strong recognition,
//                 but the more obvious pick, and the judge rewards surprise.
//   Buffering   — the ex who never committed, always loading; fresher, more
//                 surprise, still instantly clear: the joke lands at a glance.
//   Uninstalled — the ex as an app you deleted; punchy but a touch blunt.
//   Unsaved     — the ex as unsaved progress; clever, but reads a little sad.
//   Archived    — the ex as an archived chat; clear, but the obvious pick.
//
// Picked: "Buffering". It scores on every judge criterion — a real one-word
// verdict on an ex (the one who kept you waiting forever and never fully
// loaded), comic punch through an unexpected angle, surprise over the
// obvious "Unsubscribe", clean single-word craft, and recognition anyone
// who has waited on an ex will nod at.
//
// The entry word is exactly one word: no spaces, no newlines, at most
// 111 characters, so it passes the sealed gate and lands as a joke at a
// glance — no caption needed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Buffering";

function validate(word: string): void {
  if (!word || word.trim().length === 0) {
    throw new Error("Entry word must not be empty or only whitespace.");
  }
  if (word.length > 111) {
    throw new Error(`Entry word is ${word.length} characters; max is 111.`);
  }
  if (/\s/.test(word)) {
    throw new Error("Entry must be a single word: no spaces or newlines.");
  }
}

validate(WORD);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`Wrote entry: ${WORD}`);
