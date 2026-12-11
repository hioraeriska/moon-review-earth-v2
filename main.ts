import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "I slowed your spin from six hours to twenty-four so life could catch up; it did, built rockets, and left trash in my front yard.";

const reviewBytes = Buffer.byteLength(review, "utf8");
if (reviewBytes < 1 || reviewBytes > 140 || review.includes("\n")) {
  throw new Error("review must be one line of at most 140 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "output.txt"), review, "utf8");
console.log(review);
