import assert from "node:assert/strict";
import test from "node:test";
import { createCleaner } from "../lib/dom";

test("createCleaner works when crypto.randomUUID is unavailable (plain http pages)", () => {
  const original = globalThis.crypto;
  const insecure = {
    getRandomValues: original.getRandomValues.bind(original),
  } as unknown as Crypto;
  Object.defineProperty(globalThis, "crypto", { value: insecure, configurable: true });
  try {
    const doc = { createElement: () => ({ textContent: "" }) } as unknown as Document;
    assert.doesNotThrow(() => createCleaner(doc));
  } finally {
    Object.defineProperty(globalThis, "crypto", { value: original, configurable: true });
  }
});
