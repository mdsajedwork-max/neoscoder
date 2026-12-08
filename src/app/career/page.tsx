import type { Metadata } from "next";
import CareerClient from "./CareerClient";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join the NEOS CODER team. Explore open roles and see why our people build the future of laptops, accessories, and enterprise software together.",
  alternates: { canonical: "/career" },
  openGraph: {
    title: "Careers | NEOS CODER",
    description:
      "Join the NEOS CODER team. Explore open roles and see why our people build the future of laptops, accessories, and enterprise software together.",
    url: "/career",
  },
};

export default function CareerPage() {
  return <CareerClient />;
}
