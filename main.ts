// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text is the source of a Node.js 22 program that reads a JSON
// array from stdin, keeps the first record for each id, sorts the survivors
// by ascending numeric id, and writes them to stdout with all fields intact.
const program = `// Keep the first record per id, then sort by numeric id.
// Comparing ids directly (not subtracting) keeps negative and
// large safe-integer ids in true numeric order.
const chunks = [];
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => chunks.push(chunk));
process.stdin.on("end", () => {
  const records = JSON.parse(chunks.join(""));
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }
  const cleaned = [...firstById.values()].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0
  );
  process.stdout.write(JSON.stringify(cleaned));
});
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), program, "utf8");
