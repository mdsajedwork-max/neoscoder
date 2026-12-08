import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { accessoriesData, findAccessoryProduct } from "@/data/accessoriesData";
import AccessoryDetailClient from "./AccessoryDetailClient";

export function generateStaticParams() {
  return accessoriesData.products
    .filter((p) => p.id)
    .map((p) => ({ id: p.id as string }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = findAccessoryProduct(id);

  if (!product || !product.id) {
    return {
      title: "Accessory Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `/accessories/${product.id}`;

  return {
    title: product.title,
    description: product.description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${product.title} | NeosCoder Limited`,
      description: product.description,
      url: canonicalUrl,
      images: product.image ? [{ url: product.image }] : undefined,
    },
  };
}

export default async function AccessoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = findAccessoryProduct(id);

  if (!product || !product.id) {
    notFound();
  }

  // Alias/typo slugs permanently redirect to the canonical product URL
  // instead of serving duplicate content at both.
  if (product.id !== id) {
    permanentRedirect(`/accessories/${product.id}`);
  }

  return <AccessoryDetailClient product={product} />;
}
