import { createFileRoute } from "@tanstack/react-router";
import { LandingPage, landingHead } from "@/components/landing/landing-page";

export const Route = createFileRoute("/en/")({
  head: () => landingHead("en"),
  component: () => <LandingPage lang="en" />,
});
