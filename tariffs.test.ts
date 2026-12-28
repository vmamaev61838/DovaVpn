import { describe, expect, test } from "bun:test";
import { DOVA_TARIFFS, DOVA_PERIODS, getDovaTariff, getDovaPlanKey } from "./tariffs.ts";

describe("DOVA tariff catalog", () => {
  for (const tier of DOVA_TARIFFS) {
    for (const traffic of tier.trafficOptions) {
      for (const period of DOVA_PERIODS) {
        test(tier.name + " · " + traffic.trafficGb + " GB · " + period.months + " months uses 1:1 Stars pricing", () => {
          const tariff = getDovaTariff(tier.id, traffic.trafficGb, period.months);
          expect(tariff).not.toBeNull();
          expect(tariff!.stars).toBe(tariff!.priceRub);
          expect(getDovaPlanKey(tier.id, traffic.trafficGb, period.months)).toBe(tier.id + ":" + traffic.trafficGb + ":" + period.months);
        });
      }
    }
  }

  test("rejects unknown tier, traffic or term", () => {
    expect(getDovaTariff("unknown", 100, 1)).toBeNull();
    expect(getDovaTariff("guard", 999, 1)).toBeNull();
    expect(getDovaTariff("guard", 100, 2)).toBeNull();
  });
});
