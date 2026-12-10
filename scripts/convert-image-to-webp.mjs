import { access } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";

const [inputArg, outputArg, qualityArg] = process.argv.slice(2);

function printUsage() {
  console.error(
    "Usage: pnpm image:webp -- <input.jpg|jpeg|png> [output.webp] [quality: 1-100]",
  );
}

if (!inputArg || process.argv.length > 5) {
  printUsage();
  process.exit(1);
}

const inputPath = path.resolve(inputArg);
const inputExtension = path.extname(inputPath).toLowerCase();

if (![".jpg", ".jpeg", ".png"].includes(inputExtension)) {
  console.error("Input must be a JPEG or PNG image.");
  process.exit(1);
}

const quality = qualityArg === undefined ? 85 : Number(qualityArg);
if (!Number.isInteger(quality) || quality < 1 || quality > 100) {
  console.error("Quality must be an integer between 1 and 100.");
  process.exit(1);
}

const outputPath = path.resolve(
  outputArg ?? inputPath.replace(/\.(jpe?g|png)$/i, ".webp"),
);

if (path.extname(outputPath).toLowerCase() !== ".webp") {
  console.error("Output file must use the .webp extension.");
  process.exit(1);
}

try {
  await access(inputPath);
} catch {
  console.error(`Input file not found: ${inputPath}`);
  process.exit(1);
}

if (inputPath === outputPath) {
  console.error("Input and output paths must be different.");
  process.exit(1);
}

const result = spawnSync(
  "pnpm",
  [
    "dlx",
    "sharp-cli@6.1.0",
    "--input",
    inputPath,
    "--output",
    outputPath,
    "--format",
    "webp",
    "--quality",
    String(quality),
  ],
  { stdio: "inherit" },
);

if (result.error) throw result.error;
if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

console.log(`WebP created: ${outputPath} (quality ${quality})`);
