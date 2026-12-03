import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/landing/legal-page";

export const Route = createFileRoute("/en/terms")({
  head: () => legalHead("en", "terms"),
  component: () => <LegalPage lang="en" doc="terms" />,
});
