import type { Metadata } from "next";
import SupportClient from "./SupportClient";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Get help with NEOS CODER products. Search our support articles or contact our team for assistance with SkyBook laptops and accessories.",
  alternates: { canonical: "/support" },
  openGraph: {
    title: "Support | NEOS CODER",
    description:
      "Get help with NEOS CODER products. Search our support articles or contact our team for assistance with SkyBook laptops and accessories.",
    url: "/support",
  },
};

export default function SupportPage() {
  return <SupportClient />;
}
