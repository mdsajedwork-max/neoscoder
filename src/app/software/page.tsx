import type { Metadata } from "next";
import SoftwareClient from "./SoftwareClient";

export const metadata: Metadata = {
  title: "Software",
  description:
    "Discover NEOS CODER's enterprise software — HR platforms and business tools engineered to streamline operations and boost productivity.",
  alternates: { canonical: "/software" },
  openGraph: {
    title: "Software | NEOS CODER",
    description:
      "Discover NEOS CODER's enterprise software — HR platforms and business tools engineered to streamline operations and boost productivity.",
    url: "/software",
  },
};

export default function SoftwarePage() {
  return <SoftwareClient />;
}
