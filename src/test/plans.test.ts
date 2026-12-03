import { describe, expect, it } from "vitest";
import { maintenance, plans } from "@/components/landing/plans-data";

describe("plans", () => {
  it("offers two plans: Express at $100.000 and Completo at $250.000", () => {
    expect(plans.map((p) => [p.name, p.price])).toEqual([
      ["Presencia Express", "$100.000"],
      ["Sistema Web Completo", "$250.000"],
    ]);
  });

  it("charges maintenance at $50.000 per month instead of selling it as a plan", () => {
    expect(maintenance.price).toBe("$50.000");
    expect(plans.some((p) => /mantenimiento/i.test(p.name))).toBe(false);
  });

  it("includes Google Maps in both plans", () => {
    expect(plans.every((p) => p.features.includes("Google Maps"))).toBe(true);
  });
});
