import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Locate submission.txt next to this file, independent of the
// process working directory (no __dirname, no relative paths).
const submissionPath = fileURLToPath(
  new URL("./submission.txt", import.meta.url),
);

const line = readFileSync(submissionPath, "utf8");

// Gate check (kit limit: 1–160 characters, not only whitespace).
if (line.trim().length === 0 || line.length > 160) {
  throw new Error(
    `entry must be 1-160 characters, got ${line.length} characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

process.stdout.write(line + "\n");
