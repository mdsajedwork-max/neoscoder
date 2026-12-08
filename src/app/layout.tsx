import type { Metadata } from "next";
import { Outfit, Tektur } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});
const tektur = Tektur({
  subsets: ["latin"],
  weight: ["400", "600", "800", "900"],
  variable: "--font-tektur",
  display: "swap",
});

const SITE_URL = "https://neoscoder.com";
const SITE_NAME = "NeosCoder Limited";
const SITE_DESCRIPTION =
  "NeosCoder Limited, part of Akij Venture in Dhaka, builds custom software, enterprise SaaS (NeosHR, MABI), and products like Metro Mart ecommerce. BASIS member.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Intelligent Innovation and Beyond`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.svg",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Intelligent Innovation and Beyond`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Intelligent Innovation and Beyond`,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/neos-logo.svg`,
  description: SITE_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased dark ${outfit.variable} ${tektur.variable}`}>
      <body className="min-h-full flex flex-col bg-[#030514] text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Sidebar />
        <Header />
        <main className="flex-1 relative overflow-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
