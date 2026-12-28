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
 * Approved DOVA VPN traffic and RUB price grid.
 * Telegram Stars amounts are intentionally not inferred from RUB prices:
 * they must be explicitly configured before enabling Stars checkout.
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
    ],
  },
  {
    id: "dovahkiin",
    name: "Довакин",
    description: "Максимальный запас трафика",
    trafficOptions: [
      { trafficGb: 500, pricesRub: { 1: 500, 3: 1250, 6: 2250, 12: 4000 } },
      { trafficGb: 650, pricesRub: { 1: 650, 3: 1625, 6: 2925, 12: 5200 } },
    ],
  },
];

export function getDovaTariff(tierId: string, trafficGb: number, months: number) {
  const tier = DOVA_TARIFFS.find((item) => item.id === tierId);
  const traffic = tier?.trafficOptions.find((item) => item.trafficGb === trafficGb);
  if (!tier || !traffic || !DOVA_PERIODS.some((period) => period.months === months)) return null;
  const priceRub = traffic.pricesRub[months as DovaPeriodMonths];
  return { tier, trafficGb, months: months as DovaPeriodMonths, priceRub };
}

export function getDovaPlanKey(tierId: string, trafficGb: number, months: number) {
  return `${tierId}:${trafficGb}:${months}`;
}
