import { describe, it, expect } from "@jest/globals";
import { isAflSeason } from "../squiggle";

describe("isAflSeason", () => {
  it("returns true in mid-July", () => {
    expect(isAflSeason(new Date("2026-07-15"))).toBe(true);
  });
  it("returns false in February", () => {
    expect(isAflSeason(new Date("2026-02-15"))).toBe(false);
  });
  it("returns true in late September (finals)", () => {
    expect(isAflSeason(new Date("2026-09-25"))).toBe(true);
  });
});
