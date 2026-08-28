import { readdir, readFile } from "node:fs/promises";

const imageDirectory = new URL("../public/images/", import.meta.url);
const files = (await readdir(imageDirectory)).filter((file) => file.endsWith(".webp"));
const failures = [];

for (const file of files) {
  const bytes = await readFile(new URL(file, imageDirectory));

  if (
    bytes.length < 20 ||
    bytes.subarray(0, 4).toString("ascii") !== "RIFF" ||
    bytes.subarray(8, 12).toString("ascii") !== "WEBP"
  ) {
    failures.push(`${file}: invalid WebP header`);
    continue;
  }

  const declaredLength = bytes.readUInt32LE(4) + 8;
  if (declaredLength !== bytes.length) {
    failures.push(`${file}: header declares ${declaredLength} bytes, file has ${bytes.length}`);
    continue;
  }

  let offset = 12;
  while (offset + 8 <= bytes.length) {
    const chunkLength = bytes.readUInt32LE(offset + 4);
    const nextOffset = offset + 8 + chunkLength + (chunkLength % 2);

    if (nextOffset > bytes.length) {
      failures.push(`${file}: truncated WebP chunk at byte ${offset}`);
      break;
    }

    offset = nextOffset;
  }

  if (offset !== bytes.length && !failures.some((failure) => failure.startsWith(`${file}:`))) {
    failures.push(`${file}: malformed WebP chunk layout`);
  }
}

if (failures.length > 0) {
  throw new Error(`Invalid marketing images:\n${failures.join("\n")}`);
}

console.log(`Validated ${files.length} complete WebP assets.`);
