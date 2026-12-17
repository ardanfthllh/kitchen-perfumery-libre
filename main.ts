// Guard: recipe text is checked against the 800-character gate.
// Kitchen Perfumery: an original inspired-by Libre recipe for one bottle.
// Competition: u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e
// Standard library only; no network. Writes /output/entry.txt (1-800 chars).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

type Ingredient = { name: string; grams: number };
type Layer = { label: string; items: Ingredient[] };

// Lavender is split on purpose: a brighter dose opens the scent, and a
// second dose carries it into the orange-blossom and jasmine heart.
const layers: Layer[] = [
  {
    label: "Top",
    items: [
      { name: "lavender oil", grams: 0.35 },
      { name: "mandarin oil", grams: 0.45 },
      { name: "blackcurrant bud absolute", grams: 0.2 },
      { name: "petitgrain oil", grams: 0.3 },
    ],
  },
  {
    label: "Heart",
    items: [
      { name: "lavender oil", grams: 0.45 },
      { name: "orange blossom absolute", grams: 0.6 },
      { name: "jasmine absolute", grams: 0.35 },
    ],
  },
  {
    label: "Base",
    items: [
      { name: "musk oil", grams: 0.5 },
      { name: "vanilla absolute", grams: 0.35 },
      { name: "cedarwood oil", grams: 0.3 },
      { name: "ambergris accord", grams: 0.25 },
    ],
  },
];

const alcoholGrams = 25.9;
const bottleGrams = 30;

const sum = (items: Ingredient[]): number =>
  items.reduce((total, item) => total + item.grams, 0);

const layerGrams = layers.map((layer) => sum(layer.items));
const concentrateGrams = layerGrams.reduce((a, b) => a + b, 0);
const totalGrams = concentrateGrams + alcoholGrams;
const strength = Math.round((concentrateGrams / totalGrams) * 100);
const ratio = layerGrams
  .map((grams) => Math.round((grams / concentrateGrams) * 100))
  .join(":");

if (Math.abs(totalGrams - bottleGrams) > 0.001) {
  console.error(`Formula totals ${totalGrams.toFixed(2)}g, not ${bottleGrams}g.`);
  process.exit(1);
}

const formatLayer = (layer: Layer): string =>
  `${layer.label}: ` +
  layer.items
    .map((item) => `${item.name} ${item.grams.toFixed(2)}g`)
    .join(", ") +
  ".";

const lines: string[] = [
  "Libre at the Kitchen Table - original inspired-by, one 30g bottle (not the proprietary formula)",
  ...layers.map(formatLayer),
  `Carrier: perfumer's alcohol ${alcoholGrams.toFixed(2)}g. Total ${totalGrams.toFixed(2)}g; concentrate ${concentrateGrams.toFixed(2)}g, about ${strength}% (top:heart:base ${ratio}).`,
  "Mix: weigh base, heart, then top into a glass bottle on a 0.01g scale; swirl 1 minute, add alcohol, cap, shake 20 seconds.",
  "Macerate: rest 14 days cool and dark, shaking gently daily; test on paper, rest 7 more days if harsh.",
  "Safety: patch-test one drop inside your elbow for 24 hours; do not wear if skin itches or reddens.",
];

const entry = lines.join("\n");
const characters = [...entry].length;

if (characters < 1 || characters > 800 || entry.trim().length === 0) {
  console.error(`Entry is ${characters} characters; gate needs 1 to 800.`);
  process.exit(1);
}

// The grader mounts /output, so never delete it; create if needed and
// overwrite entry.txt in place.
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, entry, "utf8");
console.log(
  `Wrote ${characters} characters (${Buffer.byteLength(entry, "utf8")} bytes) to ${entryPath}`,
);
