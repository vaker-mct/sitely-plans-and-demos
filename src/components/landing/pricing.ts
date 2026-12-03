export type Lang = "es" | "en";

/**
 * Same numbers in both languages: pesos (thousands) in Spanish, US dollars in English.
 * Maintenance is a monthly charge on top of either plan, never a plan of its own.
 */
export const pricing = {
  es: { currency: "ARS", express: "$100.000", complete: "$250.000", maintenance: "$50.000" },
  en: { currency: "USD", express: "$100", complete: "$250", maintenance: "$50" },
} as const satisfies Record<Lang, Record<string, string>>;
