// The Solana One-Liner Open — one line pitching the Solana network itself,
// written to the grader's file.
//
// The line pitches the network, not a coin or a price: Solana's blocks arrive
// roughly every 400 milliseconds because the network keeps its own time
// (proof of history), so an action never waits for the next block the way it
// does on slower chains. That time-keeping is the setup no other entry uses:
// the field is crowded with money-moving-faster-than-a-text lines, and two
// entries already combine game turns, tickets and payments settling together,
// so this line leads with the clock instead.
// The program does one thing: it puts exactly one line of text at the absolute
// path the contest reads, /output/entry.txt. Nothing else is produced.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Solana keeps its own time, writing a new page of its ledger every 400 milliseconds — so nothing you do on it ever waits for the next page.";

// The gate only accepts one line of 1 to 200 characters, so refuse to write
// anything that would fail it instead of producing a bad file.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line must be one line of 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
