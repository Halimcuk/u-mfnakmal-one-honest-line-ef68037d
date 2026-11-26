import { mkdirSync, writeFileSync } from "node:fs";

// One honest line: the vague "just fix it" prompt, where "it" could be anything.
const line = "You said 'just fix it' like 'it' was one bug, not your whole undocumented project in a trench coat.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
