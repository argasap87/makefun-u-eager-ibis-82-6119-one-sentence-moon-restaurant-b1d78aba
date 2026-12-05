// One-Sentence Moon Restaurant Review — make.fun entry
// One sentence, 138 characters, no trailing newline, written to
// /output/entry.txt. The line names a real lunar place (Sea of Tranquility),
// a specific dish (moon-dust risotto) and one surprising lunar detail:
// in low gravity the soup floats politely back into its bowl.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "At the Sea of Tranquility Bistro, the moon-dust risotto arrives by Earthlight and the low-gravity soup floats politely back into its bowl.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(`wrote /output/entry.txt (${review.length} characters)`);
