// The 2 AM Three-Ingredient Snack — writes the recipe to entry.txt.
// Plan logic (see FUNNEL.md): exactly three ingredients, and the
// cooking medium comes from them — chili crisp goes in the pan
// first so bottoms crisp, the dumplings' own ice steams them under
// a lid, and beaten egg poured around sets into a lacy skirt that
// joins all eight into one sheet. No fourth ingredient is named.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Egg-Skirt Potstickers",
  "Exactly three ingredients: 8 frozen dumplings (200g), 1 egg, 2 tsp chili crisp.",
  "1. Spoon 1 tsp chili crisp into a cold nonstick pan, stand dumplings flat-side down on it, lid on, medium-low 6 minutes: their ice steams them through, bottoms crisp.",
  "2. Beat the egg, pour it around them. Lid on 90 seconds until just set; lid off 60 seconds until edges turn lacy and golden. Spoon the last tsp chili crisp over the tops.",
  "3. Slide the sheet onto a plate, tear it apart: juicy centres, crunchy egg lace, chili heat in every bite. One pan, one fork, 9 minutes, eaten at the fridge.",
];

const text = lines.join("\n") + "\n";
if (text.length > 600) throw new Error(`recipe is ${text.length} chars, over the 600 gate`);
if (text.trim().length === 0) throw new Error("recipe is empty");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt: ${text.length} chars`);
