import type { Metadata } from "next";
import HomeClient from "./HomeClient";

const TITLE = "NeosCoder Limited | Custom Software, SaaS & IT, Dhaka";
const DESCRIPTION =
  "NeosCoder Limited, part of Akij Venture in Dhaka, builds custom software, enterprise SaaS (NeosHR, MABI), and products like Metro Mart ecommerce. BASIS member.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://neoscoder.com/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://neoscoder.com/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "NeosCoder Limited" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function Home() {
  return <HomeClient />;
}
