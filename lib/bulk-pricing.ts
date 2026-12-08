export type BulkPriceBand = "regular" | "discount-5" | "discount-10" | "bulk";

/** Exact mutually exclusive quantity bands used by calculator UX and quotation routing. */
export function pricingBandForUnits(units: number): BulkPriceBand {
  const count = Math.floor(Number.isFinite(units) ? units : 0);
  if (count >= 20) return "bulk";
  if (count >= 10) return "discount-10";
  if (count >= 5) return "discount-5";
  return "regular";
}

export const BULK_PROMO_STARTING_PRICES = {
  basicPerUnit: 75,
  chemicalPerUnit: 95,
} as const;

/** Returns the exact valid range for a form's selected quantity tier. */
export function quantityBandMatches(units: number, band: string): boolean {
  const count = Math.floor(units);
  if (!Number.isInteger(units)) return false;
  if (band === "500+") return count >= 500 && count <= 10_000;
  const match = /^(\d+)–(\d+)$/.exec(band);
  return match ? count >= Number(match[1]) && count <= Number(match[2]) : false;
}
