// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Writes one formula text (279 chars, under the 280-char gate) to /output/entry.txt.
// The formula is a dense, copyable recipe: exact 2-second hook, concrete caption
// system, timestamped retention beats applied to the example Short
// "I Let My AI Farm a Testnet While I Slept", tool chain, and the series carry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "HOOK: 06:00 alarm closeup; text 'Balance moved overnight'; voice 'I slept. My AI didn't.' CAPS: word-by-word Anton lower-third, $=yellow. BEATS: 02:00/03:30/05:00 trades at 5/10/15s, 20s the loss, 26s balance, 29s next Q. TOOLS: GPT-4o, ElevenLabs, CapCut. Next Short opens on Q.";

// Fail fast instead of submitting an invalid entry: the sealed gate only
// accepts 1-280 UTF-8 characters, and an over-long text scores 0.
if ([...ENTRY].length < 1 || [...ENTRY].length > 280) {
  throw new Error(`entry.txt must be 1-280 chars, got ${[...ENTRY].length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
