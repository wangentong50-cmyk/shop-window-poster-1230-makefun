// The story of a poster in a small shop window.
import { mkdirSync, writeFileSync } from "node:fs";

const entry: string = [
  "The shop is The Umbrella Hospital, one narrow window between a bakery and a bus stop, and its poster is a single red umbrella drawn life-size, open, dripping into a tin cup, under five words: \"We mend what rain remembers.\"",
  "",
  "Under the cup, in smaller letters: \"Broken rib, torn seam, lost tip: $9 flat, ready before the next shower, or the repair is free.\" In the window itself there is nothing else to buy, only a row of healed umbrellas standing in a milk churn, each with a paper tag: 'Mrs. Okafor, third winter.' 'The green one, apologised to.' A passerby waiting for the bus reads the tags the way you read names on a war memorial, and understands the promise before the price: this is a place that keeps things, in a street of places that replace them.",
  "",
  "That is the whole poster. It does not shout. It drips, patiently, at exactly the height of a wet coat, and by the time your bus comes you have already decided which umbrella at home deserves a second life.",
].join("\n");

function assertPoster(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.length > 1000) {
    throw new Error("poster story must be 1 to 1000 characters");
  }
  if (!trimmed.includes("$9")) {
    throw new Error("poster story must give an exact price");
  }
  // Whole story in three beats: the shop and poster words, the window
  // image with its promise, and the closing decision.
  if (trimmed.split("\n\n").length !== 3) {
    throw new Error("poster story must have 3 paragraphs");
  }
  for (const beat of ["The Umbrella Hospital", "We mend what rain remembers",
                      "ready before the next shower", "milk churn"]) {
    if (!trimmed.includes(beat)) throw new Error(`poster story lost a beat: ${beat}`);
  }
  return trimmed;
}

const text = assertPoster(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(text);
