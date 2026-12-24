import { readFileSync } from "node:fs";

const counts = new Map<string, number>();
for (const raw of readFileSync(process.argv[2], "utf8").split("\n")) {
  const line = raw.trim();
  if (!line || line.startsWith("#")) continue;
  counts.set(line, (counts.get(line) ?? 0) + 1);
}
console.log("| Rule | Count |\n| --- | ---: |");
for (const [k, v] of counts) console.log(`| ${k} | ${v} |`);