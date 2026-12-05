import { createFileRoute } from "@tanstack/react-router";
import { routeHead } from "@/lib/seo-pages";
import { Services } from "../services";

// English version of /services — same page component, language comes from the /en URL.
export const Route = createFileRoute("/en/services")({
  head: () => routeHead("/services", "en"),
  component: Services,
});
