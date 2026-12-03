import { describe, expect, it } from "vitest";
import { copy } from "@/components/landing/i18n";
import { pricing } from "@/components/landing/pricing";

describe("pricing", () => {
  it("charges pesos in Spanish: $100.000, $250.000 and $50.000 maintenance", () => {
    expect(pricing.es).toEqual({
      currency: "ARS",
      express: "$100.000",
      complete: "$250.000",
      maintenance: "$50.000",
    });
  });

  it("charges the same numbers in US dollars in English: $100, $250 and $50 maintenance", () => {
    expect(pricing.en).toEqual({
      currency: "USD",
      express: "$100",
      complete: "$250",
      maintenance: "$50",
    });
  });

  it.each(["es", "en"] as const)("%s: two plans, maintenance is monthly on both", (lang) => {
    const plans = copy[lang].plans;
    expect(plans.items.map((p) => p.price)).toEqual([
      pricing[lang].express,
      pricing[lang].complete,
    ]);
    expect(plans.maintenancePrice).toContain(pricing[lang].maintenance);
    expect(plans.items.some((p) => /manten|mainten/i.test(p.name))).toBe(false);
  });

  it.each(["es", "en"] as const)("%s: both plans include Google Maps", (lang) => {
    expect(copy[lang].plans.items.every((p) => p.features.includes("Google Maps"))).toBe(true);
  });
});
