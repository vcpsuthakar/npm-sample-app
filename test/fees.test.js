import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateFee } from "../src/fees.js";

test("DuitNow has no fee", () => {
  assert.equal(calculateFee(100, "DUITNOW"), 0);
});

test("FPX has a fixed fee of 0.50", () => {
  assert.equal(calculateFee(100, "FPX"), 0.5);
});

test("card fee is 1.5 percent, rounded to 2 decimals", () => {
  assert.equal(calculateFee(33.33, "CARD"), 0.5);
});

test("rejects a negative amount", () => {
  assert.throws(() => calculateFee(-1, "CARD"), RangeError);
});

test("rejects an unknown method", () => {
  assert.throws(() => calculateFee(10, "CHEQUE"), /unsupported payment method/);
});
