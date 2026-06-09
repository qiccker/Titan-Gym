import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/components/dashboard/Dashboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TITAN GMS — Control Deck" },
      { name: "description", content: "Elite gym management dashboard for high-performance facilities." },
      { property: "og:title", content: "TITAN GMS — Control Deck" },
      { property: "og:description", content: "Elite gym management dashboard for high-performance facilities." },
    ],
  }),
  component: Dashboard,
});
