import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "One star: the mattress snores, the kitchen serves the same brown pebbles nightly in a chipped bowl, and the concierge licks his own thumb to wipe my chin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
