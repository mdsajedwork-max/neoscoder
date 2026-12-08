import type { Metadata } from "next";
import AccessoriesClient from "./AccessoriesClient";

export const metadata: Metadata = {
  title: "Accessories",
  description:
    "Shop NEOS CODER accessories — NKEYS keyboards, PULSE mice, NWAVE headphones, mouse pads, USB hubs, and more built for SkyBook laptops.",
  alternates: { canonical: "/accessories" },
  openGraph: {
    title: "Accessories | NEOS CODER",
    description:
      "Shop NEOS CODER accessories — NKEYS keyboards, PULSE mice, NWAVE headphones, mouse pads, USB hubs, and more built for SkyBook laptops.",
    url: "/accessories",
  },
};

export default function AccessoriesPage() {
  return <AccessoriesClient />;
}
