// The Dinner Table Argument Line — one sharp, funny sentence arguing an
// unpopular food opinion: measuring garlic "with your heart" does not make
// you a bold cook, it just flattens five different recipes into the same
// pan of garlic bread wearing different names on the menu.
// The line is 152 characters / 27 words, inside the 180-character gate.
//
// The program is fully deterministic: the line is a fixed string constant.
// No randomness, no clock, no environment input — every run writes the
// exact same bytes to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Measure garlic with your heart and five different recipes all come out tasting like the same pan of garlic bread, just with different names on the menu.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
