import type { Metadata } from "next";
import { getJobBySlug } from "@/lib/careerApi";
import CareerDetailClient from "./CareerDetailClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const job = getJobBySlug(id);

  if (!job) {
    return {
      title: "Position Not Found",
      robots: { index: false, follow: false },
    };
  }

  const description =
    job.jobSummary ||
    `${job.title} — ${job.department} role at NeosCoder Limited, ${job.location || "Dhaka"}.`;
  const canonicalUrl = `/career/${job.slug || job.id}`;

  return {
    title: job.title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${job.title} | NeosCoder Limited Careers`,
      description,
      url: canonicalUrl,
    },
  };
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = getJobBySlug(id);

  return <CareerDetailClient jobId={id} initialJob={job} />;
}
