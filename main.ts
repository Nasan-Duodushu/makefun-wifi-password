// Wi-Fi Password Punchline Sprint — make.fun entry
// One line about Wi-Fi passwords. The modal field will be full of
// sticky-note passwords and "guest" networks, so this one takes a
// different angle: the router as the only thing in the house that
// enforces a boundary. Three wrong guesses, an hour locked out, and
// the punch lands on the last word — the router has boundaries, and
// nobody else in the house does.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "I typed the Wi-Fi password wrong three times. The router locked me out for an hour. It's the only thing in this house with boundaries.";

function writeEntry(text: string): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
  // not only white space. Refuse to write anything outside the gate.
  const chars = [...text].length;
  const singleLine = !text.includes("\n");
  if (chars < 1 || chars > 140 || text.trim().length === 0 || !singleLine) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 one-line gate`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text + "\n", "utf8");
  chmodSync("/output/entry.txt", 0o644);
  console.log(`wrote ${chars} characters to /output/entry.txt`);
}

writeEntry(LINE);
