import { describe, it, expect } from "@jest/globals";
import { localSiderealTime, melbourneNow } from "../time";

describe("localSiderealTime", () => {
  it("returns LST in hours for a known date", () => {
    const lst = localSiderealTime(new Date("2000-01-01T00:00:00Z"), 144.96);
    expect(lst).toBeGreaterThan(16);
    expect(lst).toBeLessThan(17);
  });
});

describe("melbourneNow", () => {
  it("returns a date object roughly tracking real now", () => {
    const m = melbourneNow();
    expect(m.getTime()).toBeCloseTo(Date.now(), -3);
  });
});
