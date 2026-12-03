import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/landing/legal-page";

export const Route = createFileRoute("/en/privacy")({
  head: () => legalHead("en", "privacy"),
  component: () => <LegalPage lang="en" doc="privacy" />,
});
