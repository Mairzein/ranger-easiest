// Entry 2 — The Easiest Bounty in the World (u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
// YANG BERUBAH: dari kata KEINDAHAN (Serendipity) menjadi kata INDERA (Petrichor — bau tanah sesudah hujan)
// Sumber strategi: Ain_Strategi_Batch_E2.md
// RANGER.CO — Divisi Code (Budi, Builder)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE = "Petrichor";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(line: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

writeEntry(ENTRY_LINE);

// Output: persis "Petrichor" — 9 byte, 1 kata, tanpa newline.
