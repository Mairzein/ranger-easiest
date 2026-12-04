// The Easiest Bounty in the World — Entry 1 (RANGER.CO / Budi, Divisi Code)
// Kata entry dari tangga Ain: riset/Ain_Riset_easiest-bounty.md, Entry 1 Probe (Serendipity).
// Tangga: Serendipity (tolok ukur) -> Petrichor -> All-in Sonder. Satu kata, berdiri sendiri, tanpa penjelasan.
// Program menulis tepat SATU kata ke /output/entry.txt (BUKAN stdout), tanpa spasi/newline.
// Gate kit: UTF-8 1-280 karakter; brief judge mewajibkan persis 1 kata.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Kata Entry 1 — jangan diubah tanpa kunci ulang Ain/Lili. */
const ENTRY_WORD = "Serendipity";

/** Direktori output grader; env hanya untuk uji lokal di luar container. */
function outputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override.length > 0) return override;
  return "/output";
}

/** Tulis kata entry persis apa adanya (UTF-8, tanpa tambahan newline). */
function writeEntry(word: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), word, "utf8");
}

writeEntry(ENTRY_WORD);
