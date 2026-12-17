import { mkdirSync, writeFileSync } from "node:fs";

// The joke is a deadpan complaint whose own evidence convicts the reporter:
// the app is right about the thirsty fern, and the reporter's faithful
// morning watering routine is aimed at the plastic plant beside it. The
// semicolon keeps the reporter oblivious — they state the damning fact as
// proof the app is wrong — and the turn lands on the final words.
const line =
  "Plant app says my fern is thirsty; I water the plastic one every morning";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
