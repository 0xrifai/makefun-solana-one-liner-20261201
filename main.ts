// The Solana One-Liner Open — one line pitching the Solana network itself,
// written to the grader's file.
//
// The line pitches the network, not a coin or a price: one shared ledger
// settling a game move, a ticket sale and a payment together is what Solana
// does that a single-purpose payment rail cannot — parallel execution on
// blocks roughly every 400 milliseconds, so nothing waits in line.
// The program does one thing: it puts exactly one line of text at the absolute
// path the contest reads, /output/entry.txt. Nothing else is produced.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Solana is one shared ledger where a game move, a ticket sale, and a payment all settle in the same half-second — no queues, no waiting room.";

// The gate only accepts one line of 1 to 200 characters, so refuse to write
// anything that would fail it instead of producing a bad file.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line must be one line of 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
