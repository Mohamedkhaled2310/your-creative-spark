import { createFileRoute } from "@tanstack/react-router";
import { routeHead } from "@/lib/seo-pages";
import { Contact } from "../contact";

// English version of /contact — same page component, language comes from the /en URL.
export const Route = createFileRoute("/en/contact")({
  head: () => routeHead("/contact", "en"),
  component: Contact,
});
