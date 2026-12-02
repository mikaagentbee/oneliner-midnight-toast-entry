// Midnight Honey-Chilli Toast — one slice, four pantry ingredients, five minutes.
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (grader sandbox),
// falling back to a local ./output/entry.txt for local runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Midnight Honey-Chilli Toast

Melt a knob of butter in a pan and fry one thick slice of bread until golden, edges crackling. Spread thickly with cream cheese, drizzle with a spoonful of honey, and scatter a pinch of chilli flakes on top. Warm buttery crunch, cool cream, honey pooling into every crumb, then a slow chilli glow — sweet, salty, spicy, gone in four bites. Five minutes, one pan, no toaster needed.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote ${recipe.length} characters to ${join(outDir, "entry.txt")}`);
