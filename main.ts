// Midnight Pantry Rescue Recipe Cards entry.
// Writes one scannable recipe card to the harness output path.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const heading = [
  "Crispy Chickpea Tomato-Butter Pasta",
  "Serves 1 | 15 min | crisp, buttery, tomato-rich, gentle heat",
];

const ingredients =
  "Ingredients: 90g pasta; 120g canned chickpeas, drained; 1 tbsp olive oil; " +
  "25g butter; 2 garlic cloves (6g), sliced; 1/2 tsp chilli flakes; " +
  "200g canned tomatoes; 1/2 tsp sugar; 15g parmesan, grated; 1 tsp salt.";

const method = [
  "Method:",
  "1. Boil pasta in 750ml water + 3/4 tsp salt, 1 min short of al dente.",
  "2. Meanwhile pat chickpeas dry; fry in oil, medium-high, 6-7 min, undisturbed first 3 min, until crisp/golden. Salt with 1/4 tsp; lift out.",
  "3. Same pan, medium: melt butter, garlic + chilli 30 sec, fragrant not brown.",
  "4. Tomatoes + sugar in; simmer 4 min until slightly thick.",
  "5. Pasta in with 80-120ml pasta water; toss 60-90 sec until glossy. Off heat, stir in parmesan.",
  "6. Bowl up; chickpeas on top.",
];

const proTip =
  "Pro tip: Never simmer chickpeas in sauce; add at serving so crunch meets silky pasta.";

function buildCard(): string {
  return [...heading, ingredients, ...method, proTip].join("\n") + "\n";
}

function main(): void {
  const card = buildCard();
  const length = [...card].length;
  if (length < 600 || length > 950) {
    throw new Error(`Recipe card length ${length} outside 600-950 characters`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, card, "utf8");
}

main();
