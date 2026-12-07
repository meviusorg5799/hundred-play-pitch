// The Hundred-Play Pitch Jam — entry: "Borrowed Zoo"
// Writes the four-line game pitch to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR when set, else /output).
//
// Concepts drafted in-session before picking this one:
//  1. Borrowed Zoo (chosen) — a borrowed-animal zoo where every animal
//     wants to escape before closing time; each run deals a new roster
//     of eight animals plus a VIP tour that cuts through the pens.
//  2. The Night Switchboard — answer a switchboard for a town where
//     every caller dialled the wrong number; each run a new set of
//     callers with conflicting emergencies.
//  3. Saltwater Choir — conduct a choir of lighthouse keepers who only
//     sing when the foghorn sounds; each run the tide redraws the shore.
// Borrowed Zoo won: the most vivid first thirty seconds (a llama eating
// the ticket booth), the most mechanical replay driver (new roster +
// tour route vs. locked pens), and the smallest buildable scope.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(dir, "entry.txt"), join(outDir, "entry.txt"));
