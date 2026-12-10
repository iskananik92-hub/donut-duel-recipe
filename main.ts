// Donut Duel: Recipes Go Head to Head
// Writes one complete donut recipe to /output/entry.txt.
// No network access; the text is fixed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Brown-Butter Maple Donuts (makes 8)

Dough: 250 g bread flour, 40 g caster sugar, 7 g instant yeast, 5 g fine salt, 120 ml whole milk warmed to 40°C, 1 large egg, 40 g unsalted butter, softened.
Glaze: 60 g icing sugar, 2 tbsp maple syrup, 1 tbsp brown butter, 1 tsp milk, pinch flaky salt.

1. Whisk flour, sugar, yeast and salt. Add milk and egg; knead 8 minutes until smooth. Gluten builds the stretch that traps gas, so the donut fries light, not dense.
2. Knead in butter, a little at a time, until glossy. Cover; rise 60 minutes at 24°C until doubled.
3. Roll 1 cm thick; cut 8 rings (8 cm cutter, 3 cm hole). Rest 25 minutes until puffy. The second rise keeps the crumb airy after frying.
4. Heat oil to 175°C. Fry 60-75 seconds per side until deep gold; drain 2 minutes on a rack.
5. Whisk glaze until smooth. Dip each warm donut, sprinkle with toasted chopped hazelnuts. The brown butter's nutty edge against the maple is the twist: sweet, salty, unmistakably homemade.`;

if ([...RECIPE].length < 1 || [...RECIPE].length > 1000) {
  throw new Error(`Recipe is ${[...RECIPE].length} characters; gate requires 1-1000.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${[...RECIPE].length} characters) to ${outDir}.`);
