import { describe, it, expect } from "@jest/globals";
import { equatorialToHorizontal, stereographicProject } from "../astronomy";

describe("equatorialToHorizontal", () => {
  it("for an observer at the south pole, declination = altitude (negated)", () => {
    const { altitude } = equatorialToHorizontal(0, -45, 0, -90);
    expect(altitude).toBeCloseTo(45, 1);
  });
});

describe("stereographicProject", () => {
  it("maps zenith to origin", () => {
    const p = stereographicProject(90, 0);
    expect(p.x).toBeCloseTo(0, 5);
    expect(p.y).toBeCloseTo(0, 5);
  });
  it("maps horizon to unit circle radius", () => {
    const p = stereographicProject(0, 0);
    expect(Math.hypot(p.x, p.y)).toBeCloseTo(1, 2);
  });
});
