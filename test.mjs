// Tests for the dinner-table argument line entry.
// Run: node test.mjs
// Checks the gate (1–180 chars, single line, non-blank) and determinism
// (two runs of main.ts produce byte-identical output, and the sha256 of
// the written line matches the constant below).
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const EXPECTED =
  "Measure garlic with your heart and five different recipes all come out tasting like the same pan of garlic bread, just with different names on the menu.";
const EXPECTED_SHA256 = createHash("sha256").update(EXPECTED, "utf8").digest("hex");

function runMain() {
  execFileSync(process.execPath, ["main.ts"], { stdio: "ignore" });
  return readFileSync("/output/entry.txt", "utf8");
}

const first = runMain();
const second = runMain();

assert.equal(first, EXPECTED, "output must equal the chosen line");
assert.equal(second, first, "two runs must produce identical output");
assert.ok(first.length >= 1 && first.length <= 180, `length ${first.length} must be 1-180`);
assert.ok(!first.includes("\n"), "entry must be a single line");
assert.ok(first.trim().length > 0, "entry must not be only whitespace");
assert.equal(
  createHash("sha256").update(first, "utf8").digest("hex"),
  EXPECTED_SHA256,
  "sha256 of the written line must match the constant",
);

console.log(`PASS: ${first.length} chars, ${first.split(/\s+/).length} words, 1 line`);
console.log(`PASS: deterministic across 2 runs, sha256 ${EXPECTED_SHA256.slice(0, 16)}…`);
console.log("All tests passed.");
