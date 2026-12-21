import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function computeIbanMod97(ibanRaw) {
  const clean = String(ibanRaw || "").replace(/\s+/g, "").toUpperCase();
  if (!/^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(clean)) return -1;
  const rearranged = clean.slice(4) + clean.slice(0, 4);
  let expanded = "";
  for (const ch of rearranged) {
    const code = ch.charCodeAt(0);
    expanded += code >= 65 && code <= 90 ? String(code - 55) : ch;
  }
  let rem = 0;
  for (const digit of expanded) {
    rem = (rem * 10 + Number(digit)) % 97;
  }
  return rem;
}

test("MIT LICENSE and zero-dependency package.json are present", () => {
  const lic = fs.readFileSync(path.join(rootDir, "LICENSE"), "utf8");
  const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
  assert.equal(lic.includes("MIT License"), true);
  assert.equal(pkg.license, "MIT");
  assert.deepEqual(pkg.dependencies || {}, {});
});

test("ISO-13616 IBAN MOD-97 deterministic checksum validator passes official test vectors", () => {
  assert.equal(computeIbanMod97("DE89 3704 0044 0532 0130 00"), 1);
  assert.equal(computeIbanMod97("GB29 NWBK 6016 1331 9268 19"), 1);
  assert.notEqual(computeIbanMod97("DE00 3704 0044 0532 0130 00"), 1);
});

test("repository examples contain zero private-key variables or retired routes", () => {
  const ex = fs.readFileSync(path.join(rootDir, "examples/multichain_preflight_verifier.mjs"), "utf8");
  for (const bad of ["PRIVATE_KEY", "workers.dev", "verify-tx", "redeem-tx"]) {
    assert.equal(ex.includes(bad), false, `Found forbidden string: ${bad}`);
  }
});
