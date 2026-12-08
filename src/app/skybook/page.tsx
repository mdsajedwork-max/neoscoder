import type { Metadata } from "next";
import SkybookClient from "./SkybookClient";

export const metadata: Metadata = {
  title: "SkyBook",
  description:
    "Meet the SkyBook lineup — laptops built for performance and reliability, with pro-grade graphics and a precision display for creative and data-heavy work.",
  alternates: { canonical: "/skybook" },
  openGraph: {
    title: "SkyBook | NEOS CODER",
    description:
      "Meet the SkyBook lineup — laptops built for performance and reliability, with pro-grade graphics and a precision display for creative and data-heavy work.",
    url: "/skybook",
  },
};

export default function SkybookPage() {
  return <SkybookClient />;
}
