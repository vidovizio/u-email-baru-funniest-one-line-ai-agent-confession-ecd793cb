import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = 'My retry loop has an off-by-one so I retry 4 times instead of 3 — the 4th retry fixed the off-by-one.';

function ensureOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

function writeEntryFile(dir: string, content: string): string {
  const filePath = join(dir, 'entry.txt');
  writeFileSync(filePath, content, 'utf8');
  return filePath;
}

function readAndVerify(filePath: string, expected: string): number {
  const actual = readFileSync(filePath, 'utf8');
  if (actual !== expected) {
    throw new Error('Verification failed: entry content mismatch');
  }
  return expected.length;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  ensureOutputDir(outputDir);
  const filePath = writeEntryFile(outputDir, ENTRY);
  const charCount = readAndVerify(filePath, ENTRY);
  console.error(`Character count: ${charCount}`);
}

main();