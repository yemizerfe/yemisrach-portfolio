import test from "node:test";
import assert from "node:assert/strict";

import { addressKey, checkRateLimit, clientAddressFrom } from "../rate-limit.js";

test("checkRateLimit allows calls up to the limit and refuses the next one", () => {
  const key = "test-limit-key";
  const options = { limit: 2, windowMs: 60_000 };

  const first = checkRateLimit(key, options);
  assert.equal(first.allowed, true);
  assert.equal(first.remaining, 1);

  const second = checkRateLimit(key, options);
  assert.equal(second.allowed, true);
  assert.equal(second.remaining, 0);

  const third = checkRateLimit(key, options);
  assert.equal(third.allowed, false);
  assert.equal(third.remaining, 0);
  assert.ok(third.retryAfterSeconds >= 1);
});

test("a window that has expired starts a fresh count", () => {
  const key = "expired-window-key";
  checkRateLimit(key, { limit: 1, windowMs: 1 });
  return new Promise((resolve) => setTimeout(resolve, 5)).then(() => {
    const result = checkRateLimit(key, { limit: 1, windowMs: 60_000 });
    assert.equal(result.allowed, true);
  });
});

test("clientAddressFrom prefers the first x-forwarded-for entry", () => {
  assert.equal(
    clientAddressFrom({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" }),
    "203.0.113.7",
  );
  assert.equal(clientAddressFrom({ "x-real-ip": "198.51.100.2" }), "198.51.100.2");
  assert.equal(clientAddressFrom({}), "unknown");
});

test("addressKey is stable and does not contain the raw address", () => {
  const address = "203.0.113.7";
  const key = addressKey(address);
  assert.equal(key, addressKey(address));
  assert.match(key, /^c[0-9a-z]+$/);
  assert.equal(key.includes(address), false);
});
