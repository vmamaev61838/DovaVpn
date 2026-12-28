import { describe, expect, test } from "bun:test";
import { DOVA_TARIFFS, DOVA_PERIODS, DOVA_TRIALS, getDovaTariff, getDovaPlanKey, getDovaTrial, getDovaTrialPlanKey, calculateDovaPrice } from "./tariffs.ts";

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

  test("10-day trial packages have the agreed traffic and 1:1 pricing", () => {
    expect(DOVA_TRIALS.map(({ tierId, trafficGb, durationDays, priceRub, stars }) => ({ tierId, trafficGb, durationDays, priceRub, stars }))).toEqual([
      { tierId: "guard", trafficGb: 50, durationDays: 10, priceRub: 50, stars: 50 },
      { tierId: "jarl", trafficGb: 125, durationDays: 10, priceRub: 125, stars: 125 },
      { tierId: "dovahkiin", trafficGb: 250, durationDays: 10, priceRub: 250, stars: 250 },
    ]);
    expect(getDovaTrial("guard")?.tier.name).toBe("Стражник");
    expect(getDovaTrial("jarl")?.tier.name).toBe("Ярл");
    expect(getDovaTrial("dovahkiin")?.tier.name).toBe("Довакин");
    expect(getDovaTrial("unknown")).toBeNull();
    expect(getDovaTrialPlanKey("jarl")).toBe("trial:jarl");
  });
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
