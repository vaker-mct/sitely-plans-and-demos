import { createFileRoute } from "@tanstack/react-router";
import { LandingPage, landingHead } from "@/components/landing/landing-page";

// No og:image here: hosting injects the project's social preview.
export const Route = createFileRoute("/")({
  head: () => landingHead("es"),
  component: () => <LandingPage lang="es" />,
});
