// Life With AI Assistants — one original line, written deterministically.
// The joke: corporate AI phrasing ("key takeaways", "next steps") invading
// the most ordinary family text there is.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  'Mum uses AI to text now. "Dinner Sunday?" arrives with key takeaways and next steps.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
