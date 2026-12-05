import { createFileRoute } from "@tanstack/react-router";
import { routeHead } from "@/lib/seo-pages";
import { About } from "../about";

// English version of /about — same page component, language comes from the /en URL.
export const Route = createFileRoute("/en/about")({
  head: () => routeHead("/about", "en"),
  component: About,
});
