// The Dinner Table Argument Line — one sharp, funny sentence arguing an
// unpopular food opinion: measuring garlic "with your heart" is not bold
// cooking, it is bullying five different recipes into tasting the same.
// The line is 145 characters / 25 words, inside the 180-character gate.
//
// The program is fully deterministic: the line is a fixed string constant.
// No randomness, no clock, no environment input — every run writes the
// exact same bytes to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Measuring garlic with your heart is not bold cooking; it is just bullying five different recipes until they all taste like the same loud Tuesday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
