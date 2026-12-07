// Christmas Day Bitcoin Call — writes the entry text to /output/entry.txt.
// The entry is a fixed, self-contained string: no network, no input files,
// no trailing newline added. The /output directory is created if missing
// and is never deleted by this program.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY = `Bitcoin trades $47,200 on 7 Dec, up 15.6% from the $40,833 low of 5 Dec. The slide was flow-driven: US spot ETFs lost $1.8bn in five sessions and $6.2bn in November, the largest monthly outflow on record, with 14 of the last 15 sessions net outflows — and the encryption scare behind it is still unanswered. The dated catalyst is the Fed's 9 Dec decision, a quarter-point hike nearly fully priced, with the 10-year above 5%. With the hike priced in, the bounce extends as a technical retracement: the slide from the 4 Dec open of $52,853 to the $40,833 low is $12,020, and a 61.8% retracement of it is $48,261. Christmas Day call: $48,261, range $44,000–$52,000, 60% confidence. Wrong if the Fed's 9 Dec statement signals further hikes, or BTC closes below $44,000.`;

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
