// Front page for Sunday 6 December 2026.
//
// The entry image is generated during the build and shipped in this
// repository as assets/entry.png. At grade time the program has no
// network, so all it does is check the bundled image and copy it to
// the output directory the grader provides.
//
// Run: MAKEFUN_OUTPUT_DIR=<dir> node main.ts

import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// The gate for this competition: at most 1024 by 1024 pixels and at
// most 1 MiB (1048576 bytes), PNG or JPEG, named entry.png.
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const MAX_BYTES = 1048576;
const OUTPUT_NAME = "entry.png";

// PNG files start with this eight-byte signature. JPEG files start
// with FF D8 FF; this entry ships a PNG, so only that form is checked.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// Path of the image bundled with this repository, resolved from this
// file's own location so the program works from any working directory.
const bundledImagePath = fileURLToPath(new URL("./assets/entry.png", import.meta.url));

function readOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir === undefined || dir.trim() === "") {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to write anywhere else.");
  }
  return dir;
}

function checkPng(bytes: Buffer): void {
  if (bytes.length < 33) {
    throw new Error(`entry image is too short to be a PNG (${bytes.length} bytes).`);
  }
  if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error("entry image does not start with a PNG signature.");
  }
  // The IHDR chunk follows the signature: 4 bytes length, 4 bytes
  // "IHDR", then width and height as 4-byte big-endian integers.
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    throw new Error(`entry image is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}.`);
  }
}

function main(): void {
  const outDir = readOutputDir();
  const image = readFileSync(bundledImagePath);
  if (image.length > MAX_BYTES) {
    throw new Error(`entry image is ${image.length} bytes, over the ${MAX_BYTES} byte limit.`);
  }
  checkPng(image);

  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, OUTPUT_NAME);
  writeFileSync(target, image);
  try {
    chmodSync(target, 0o644);
  } catch {
    // The file is already written; a chmod failure on an unusual
    // filesystem must not fail an otherwise good run.
  }

  const written = statSync(target);
  if (written.size !== image.length) {
    throw new Error(`wrote ${written.size} bytes but the image has ${image.length}.`);
  }
  // Read the file back and compare bytes: a run must only ever emit
  // the bundled image, byte for byte, so both graded runs agree.
  const roundTrip = readFileSync(target);
  if (!roundTrip.equals(image)) {
    throw new Error("the written file does not match the bundled image.");
  }
  console.log(`wrote ${target} (${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}, ${image.length} bytes)`);
}

main();
