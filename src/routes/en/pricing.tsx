import { createFileRoute } from "@tanstack/react-router";
import { routeHead } from "@/lib/seo-pages";
import { Pricing } from "../pricing";

// English version of /pricing — same page component, language comes from the /en URL.
export const Route = createFileRoute("/en/pricing")({
  head: () => routeHead("/pricing", "en"),
  component: Pricing,
});
