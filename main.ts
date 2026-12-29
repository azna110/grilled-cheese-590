import { mkdirSync, writeFileSync } from "node:fs";

// One sentence under 200 characters: sourdough, cheddar-Gruyère, mayo crust,
// low and slow, lid trick for the melt, rest so the cheese sets.
const line =
  "Mayo both outer sides of sourdough, fill with sharp cheddar, Gruyère and a pinch of mustard powder, cook low 4 min per side, lid on for last minute, rest 1 min so the cheese sets, not spills.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
