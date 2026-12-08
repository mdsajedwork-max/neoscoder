import type { Metadata } from "next";
import NewsEventsClient from "./NewsEventsClient";

const description = "Latest news, product launches and upcoming events from NeosCoder Limited.";

export const metadata: Metadata = {
  title: "News & Events",
  description,
  alternates: { canonical: "/news-events" },
  openGraph: { title: "News & Events | NeosCoder Limited", description, url: "/news-events" },
};

export default function NewsEventsPage() {
  return <NewsEventsClient />;
}
