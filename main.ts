import { mkdirSync, writeFileSync } from "node:fs";

// One-line Yelp review, from the dog, of living with its owner.
// The docked star lands first, then the household evidence, then the verdict:
// the vacuum's labour rights, the 2 a.m. fridge talks, the bowl that only
// fills once a dog is sitting on his foot, and payment in toast crust.
const line =
  "★★★★☆ One star off: the vacuum gets weekends off, I don't. He talks to the fridge at 2 a.m., forgets my bowl till I sit on his foot, then pays in toast crust. Would return.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
