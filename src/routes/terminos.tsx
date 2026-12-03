import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/landing/legal-page";

export const Route = createFileRoute("/terminos")({
  head: () => legalHead("es", "terms"),
  component: () => <LegalPage lang="es" doc="terms" />,
});
