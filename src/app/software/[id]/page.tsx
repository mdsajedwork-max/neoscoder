import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { softwareData, findSoftwareProduct, SoftwareProductItem } from "@/data/softwareData";
import { headerData } from "@/data/headerData";
import SoftwareDetailClient from "./SoftwareDetailClient";

interface ResolvedSoftware {
  product: SoftwareProductItem;
  canonicalId: string;
}

function resolveSoftware(id: string): ResolvedSoftware | null {
  const catalogMatch = findSoftwareProduct(id);
  if (catalogMatch) {
    return { product: catalogMatch, canonicalId: catalogMatch.id };
  }

  // Header nav entries (e.g. "custom-solutions") that don't have a dedicated
  // catalog entry yet still resolve to their own page rather than 404ing.
  const headerMatch = headerData.softwareProducts.find((p) => p.id === id);
  if (headerMatch) {
    return {
      product: {
        id: headerMatch.id,
        title: headerMatch.title,
        category: headerMatch.category,
        description: headerMatch.description,
        image: headerMatch.imageSrc,
        bgImage: headerMatch.imageSrc,
      },
      canonicalId: headerMatch.id,
    };
  }

  return null;
}

export function generateStaticParams() {
  return softwareData.products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const resolved = resolveSoftware(id);

  if (!resolved) {
    return {
      title: "Software Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `/software/${resolved.canonicalId}`;

  return {
    title: resolved.product.title,
    description: resolved.product.description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${resolved.product.title} | NeosCoder Limited`,
      description: resolved.product.description,
      url: canonicalUrl,
      images: resolved.product.image ? [{ url: resolved.product.image }] : undefined,
    },
  };
}

export default async function SoftwareDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resolved = resolveSoftware(id);

  if (!resolved) {
    notFound();
  }

  // Alias/typo slugs (e.g. "store-sales") permanently redirect to the
  // canonical product URL instead of serving duplicate content at both.
  if (resolved.canonicalId !== id) {
    permanentRedirect(`/software/${resolved.canonicalId}`);
  }

  return <SoftwareDetailClient product={resolved.product} />;
}
