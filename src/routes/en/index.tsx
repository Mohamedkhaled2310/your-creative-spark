import { createFileRoute } from "@tanstack/react-router";
import { routeHead } from "@/lib/seo-pages";
import { Home } from "../index";

// English version of / — same page component, language comes from the /en URL.
export const Route = createFileRoute("/en/")({
  head: () => routeHead("/", "en"),
  component: Home,
});
