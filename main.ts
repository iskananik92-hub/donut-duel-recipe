import * as fs from "node:fs";
import * as path from "node:path";

const entry: string = `Pandan Tangzhong Donuts, Gula Melaka Glaze (12)
Tangzhong: whisk 20g bread flour +100ml milk; cook stirring to 65°C/149°F, thick, ~2 min; cool 10 min. That starch traps water, keeping crumb soft.
Dough: mix 280g bread flour, 40g sugar, 6g instant yeast, 5g salt. Add tangzhong, 50ml warm milk (38°C), 1 egg (50g), 1 tsp pandan extract; knead 5 min. Knead in 50g soft butter in 3 pieces, 8 min, until smooth, stretchy. Cover, rise 60 min at 24–26°C until doubled.
Roll 1.5cm thick on floured surface; cut 8cm rounds, 3cm holes; reroll scraps once. Set on parchment squares; cover, proof 30 min until puffy; fingertip dent springs back slowly.
Heat 1L neutral oil to 175°C/350°F—a scrap bubbles steadily, browns slowly. Fry 3 at a time 60–75 sec/side until deep golden; drain on rack 2 min.
Glaze: simmer 80g gula melaka (palm sugar), 60ml coconut milk, pinch salt 3 min until syrupy; cool 5 min. Dip warm tops; sprinkle 20g toasted coconut + ¼ tsp flaky salt—the salt deepens the caramel.`;

if (entry.length < 1 || entry.length > 1000 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside the 1-1000 character gate`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to ${path.join(outputDir, "entry.txt")}`);
