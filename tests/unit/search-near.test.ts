import { describe, expect, it } from "vitest";
import { matches, nearMatches, nearPrefix } from "../../src/app/lib/search-match";
import { entryOf, isNewBuild } from "../../src/app/lib/stale-build";

// SPEC 1.24, ADR 0056: one letter wrong, missing or extra, from the 3rd letter on, for words of 4+.
describe("nearPrefix", () => {
  it.each([
    ["campatino", "camparino"], // wrong
    ["campaino", "camparino"], // missing
    ["camparrino", "camparino"], // extra
    ["miano", "milano"], // missing, 3rd letter
    ["mikano", "milano"], // wrong, 3rd letter
    ["milanoo", "milano"], // extra at the end
    ["campari", "camparino"], // exact prefix is also within one letter
    ["camparx", "camparino"], // a prefix with its last letter wrong, while typing
  ])("%s ≈ %s", (typed, word) => {
    expect(nearPrefix(typed, word)).toBe(true);
  });
  it.each([
    ["xamparino", "camparino"], // first letter wrong: another fragment
    ["cxmparino", "camparino"], // second letter wrong
    ["mlano", "milano"], // second letter missing
    ["mix", "milano"], // 3 letters: too short to forgive one
    ["campatimo", "camparino"], // two letters wrong
    ["milnao", "milano"], // swapped letters are two edits
  ])("%s is not %s", (typed, word) => {
    expect(nearPrefix(typed, word)).toBe(false);
  });
});

describe("nearMatches", () => {
  it("every typed word must start a word of the name, exactly or one letter off", () => {
    expect(nearMatches("Camparino in Galleria", ["campatino"])).toBe(true);
    expect(nearMatches("Camparino in Galleria", ["galeria", "campatino"])).toBe(true);
    expect(nearMatches("Camparino in Galleria", ["campatino", "roma"])).toBe(false);
    expect(matches("Camparino in Galleria", ["campatino"])).toBe(false);
  });
  it("a short word is never forgiven", () => {
    expect(nearMatches("Bar Sport", ["bax", "sport"])).toBe(false);
  });
});

describe("a page left open across a deploy", () => {
  const page = (src: string) =>
    `<!doctype html><script nonce="x">t()</script><script type="module" crossorigin nonce="x" src="${src}"></script>`;
  it("reads the main script of the page", () => {
    expect(entryOf(page("/assets/index-AAA.js"))).toBe("/assets/index-AAA.js");
    expect(entryOf("<!doctype html><p>offline</p>")).toBeNull();
  });
  it("reloads only when the page served now has another main script", () => {
    expect(isNewBuild("/assets/index-AAA.js", page("/assets/index-BBB.js"))).toBe(true);
    expect(isNewBuild("/assets/index-AAA.js", page("/assets/index-AAA.js"))).toBe(false);
    expect(isNewBuild("/assets/index-AAA.js", "")).toBe(false);
    expect(isNewBuild(null, page("/assets/index-BBB.js"))).toBe(false);
  });
});
