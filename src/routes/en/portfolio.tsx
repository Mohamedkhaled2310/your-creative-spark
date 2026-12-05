import { createFileRoute } from "@tanstack/react-router";
import { routeHead } from "@/lib/seo-pages";
import { PortfolioPage } from "../portfolio";

// English version of /portfolio — same page component, language comes from the /en URL.
export const Route = createFileRoute("/en/portfolio")({
  head: () => routeHead("/portfolio", "en"),
  component: PortfolioPage,
});
