import { createFileRoute, redirect } from "@tanstack/react-router";

// The CAIRN demo is a self-contained static site in public/cairn (same layout as the
// `site/` folder of the cairn-demo repository). The home route only forwards to it.
const CAIRN_URL = "/cairn/index.html";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CAIRN fleet tyre platform | Highland Tyre Services" },
      {
        name: "description",
        content:
          "CAIRN shows every tyre on a fleet before it becomes a problem. Demo for Highland Tyre Services, Invergordon, using sample data.",
      },
      { property: "og:title", content: "CAIRN fleet tyre platform | Highland Tyre Services" },
      {
        property: "og:description",
        content:
          "Fleet tyre assessment, portal, live operations and savings forecast. Demo with sample data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ href: CAIRN_URL });
  },
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <a href={CAIRN_URL} className="text-sm font-medium text-foreground underline">
        Open CAIRN
      </a>
    </div>
  );
}
