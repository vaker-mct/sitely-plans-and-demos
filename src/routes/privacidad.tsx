import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/landing/legal-page";

export const Route = createFileRoute("/privacidad")({
  head: () => legalHead("es", "privacy"),
  component: () => <LegalPage lang="es" doc="privacy" />,
});
