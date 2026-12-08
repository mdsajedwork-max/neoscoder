import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about NEOS CODER — our mission, our team, and our journey building SkyBook laptops and enterprise software as part of the Akij Venture group.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | NEOS CODER",
    description:
      "Learn about NEOS CODER — our mission, our team, and our journey building SkyBook laptops and enterprise software as part of the Akij Venture group.",
    url: "/about",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
