// JSON Cleanup Sprint — one Map pass, one numeric sort, fields intact.
// The entry text is the Node.js 22 program below.
// It keeps the first record per id, sorts survivors by ascending numeric
// id (negatives and large safe integers included), and preserves fields.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// JSON cleanup: first record per id wins, then sort by numeric id.
// One pass into a Map (O(n)), one numeric sort (O(n log n)); every
// field of each surviving record is preserved untouched.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
