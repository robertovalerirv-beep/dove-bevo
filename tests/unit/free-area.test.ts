import { describe, expect, it as test } from "vitest";
import { offsetToFree } from "../../src/app/lib/free-area";

// Map from 54 to 790 px (390×844), middle 422 (ADR 0055).
describe("offsetToFree", () => {
  test("nothing covers the map: the middle of the free part", () => {
    expect(offsetToFree(54, 790, 54, 790)).toBe(0);
    expect(offsetToFree(54, 790, 106, 768)).toBe(15);
  });
  test("a page from 365 px: the middle of the strip above it", () => {
    expect(offsetToFree(54, 790, 106, 365)).toBe(-186);
  });
  test("a strip lower than a pin: just above the page, never above the map", () => {
    expect(offsetToFree(54, 790, 106, 128)).toBe(-318);
    expect(offsetToFree(54, 790, 106, 60)).toBe(-344);
  });
});
