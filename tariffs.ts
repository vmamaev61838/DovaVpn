export type DovaTierId = "guard" | "jarl" | "dovahkiin";
export type DovaPeriodMonths = 1 | 3 | 6 | 12;

export interface DovaTrafficOption {
  trafficGb: number;
  pricesRub: Record<DovaPeriodMonths, number>;
}

export interface DovaTier {
  id: DovaTierId;
  name: string;
  description: string;
  trafficOptions: DovaTrafficOption[];
}

export const DOVA_PERIODS: Array<{ months: DovaPeriodMonths; label: string }> = [
  { months: 1, label: "1 месяц" },
  { months: 3, label: "3 месяца" },
  { months: 6, label: "6 месяцев" },
  { months: 12, label: "12 месяцев" },
];

/**
 * DOVA VPN traffic and RUB price grid. Confirmed pricing rule: 1 RUB = 1 Telegram Star.
 */
export const DOVA_TARIFFS: DovaTier[] = [
  {
    id: "guard",
    name: "Стражник",
    description: "Для повседневного использования",
    trafficOptions: [
      { trafficGb: 100, pricesRub: { 1: 100, 3: 250, 6: 450, 12: 800 } },
      { trafficGb: 150, pricesRub: { 1: 150, 3: 400, 6: 675, 12: 1200 } },
      { trafficGb: 200, pricesRub: { 1: 200, 3: 500, 6: 900, 12: 1600 } },
    ],
  },
  {
    id: "jarl",
    name: "Ярл",
    description: "Для активного использования",
    trafficOptions: [
      { trafficGb: 250, pricesRub: { 1: 250, 3: 625, 6: 1125, 12: 2000 } },
      { trafficGb: 300, pricesRub: { 1: 300, 3: 750, 6: 1350, 12: 2400 } },
      { trafficGb: 350, pricesRub: { 1: 350, 3: 875, 6: 1575, 12: 2800 } },
    ],
  },
  {
    id: "dovahkiin",
    name: "Довакин",
    description: "Максимальный запас трафика",
    trafficOptions: [
      { trafficGb: 500, pricesRub: { 1: 500, 3: 1250, 6: 2250, 12: 4000 } },
      { trafficGb: 650, pricesRub: { 1: 650, 3: 1625, 6: 2925, 12: 5200 } },
      { trafficGb: 800, pricesRub: { 1: 800, 3: 2000, 6: 3600, 12: 6400 } },
    ],
  },
];

export function getDovaTariff(tierId: string, trafficGb: number, months: number) {
  const tier = DOVA_TARIFFS.find((item) => item.id === tierId);
  const traffic = tier?.trafficOptions.find((item) => item.trafficGb === trafficGb);
  if (!tier || !traffic || !DOVA_PERIODS.some((period) => period.months === months)) return null;
  const priceRub = traffic.pricesRub[months as DovaPeriodMonths];
  return { tier, trafficGb, months: months as DovaPeriodMonths, priceRub, stars: priceRub };
}

export function getDovaPlanKey(tierId: string, trafficGb: number, months: number) {
  return `${tierId}:${trafficGb}:${months}`;
}

export interface DovaTrial {
  tierId: DovaTierId;
  trafficGb: number;
  durationDays: 10;
  priceRub: number;
  stars: number;
}

export const DOVA_TRIALS: DovaTrial[] = [
  { tierId: "guard", trafficGb: 50, durationDays: 10, priceRub: 50, stars: 50 },
  { tierId: "jarl", trafficGb: 125, durationDays: 10, priceRub: 125, stars: 125 },
  { tierId: "dovahkiin", trafficGb: 250, durationDays: 10, priceRub: 250, stars: 250 },
];

export function getDovaTrial(tierId: string) {
  const trial = DOVA_TRIALS.find((item) => item.tierId === tierId);
  const tier = DOVA_TARIFFS.find((item) => item.id === tierId);
  return trial && tier ? { ...trial, tier } : null;
}

export function getDovaTrialPlanKey(tierId: string) {
  return `trial:${tierId}`;
}

export function calculateDovaPrice(priceRub: number, discountPercent = 0) {
  const discount = Math.min(100, Math.max(0, Math.trunc(discountPercent)));
  const amount = Math.max(1, Math.round(priceRub * (100 - discount) / 100));
  return { rubles: amount, stars: amount };
}
