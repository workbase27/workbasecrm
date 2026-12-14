import { createFileRoute } from "@tanstack/react-router";

// WorkBase ships as a static HTML/CSS/JS site, kept verbatim in public/workbase.
// This route only frames it so the app opens at "/".
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WorkBase" },
      { name: "description", content: "Gestão comercial e empresarial em um só lugar." },
      { name: "author", content: "WorkBase" },
      { property: "og:title", content: "WorkBase" },
      { property: "og:description", content: "Gestão comercial e empresarial em um só lugar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <iframe className="workbase-frame" src="/workbase/index.html" title="WorkBase" />;
}
