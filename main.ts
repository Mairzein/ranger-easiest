// Entry 2b — The Easiest Bounty in the World (u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
// YANG BERUBAH: dari kata INDAH TERKENAL menjadi kata JARANG / TAK TERDUGA
// Sumber strategi: Ain_Strategi_Batch_E2.md + putusan Fandy 10:24 WIB (Petrichor ditolak — prediksi bukan Top 5, zona 6-15, saturasi tinggi)
// RANGER.CO — Divisi Code (Budi, Builder) — sesi bersih Easiest E2b

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE = "Sonder";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(line: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

writeEntry(ENTRY_LINE);

// Output: persis "Sonder" — 6 byte, 1 kata, tanpa newline.
// RISIKO TERCATAT: "sonder" kata ciptaan (Dictionary of Obscure Sorrows, belum di kamus baku) — risiko judge menolak sebagai "bukan kata". Keputusan cadangan di gate, bukan kandidat paralel.
