import { describe, expect, test } from "bun:test";
import { DOVA_TARIFFS, DOVA_PERIODS, getDovaTariff, getDovaPlanKey, calculateDovaPrice } from "./tariffs.ts";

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

  test("discounts preserve the 1:1 RUB-to-Stars rule", () => {
    expect(calculateDovaPrice(100, 0)).toEqual({ rubles: 100, stars: 100 });
    expect(calculateDovaPrice(100, 10)).toEqual({ rubles: 90, stars: 90 });
    expect(calculateDovaPrice(250, 10)).toEqual({ rubles: 225, stars: 225 });
  });

  test("rejects unknown tier, traffic or term", () => {
    expect(getDovaTariff("unknown", 100, 1)).toBeNull();
    expect(getDovaTariff("guard", 999, 1)).toBeNull();
    expect(getDovaTariff("guard", 100, 2)).toBeNull();
  });
});
