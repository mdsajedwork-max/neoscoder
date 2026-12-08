import { JobPosition, careerData } from "@/data/careerData";

// Static data source (no backend).
export async function fetchJobPositions(): Promise<JobPosition[]> {
  return careerData.positionsSection.jobs;
}

export function getJobBySlug(slug: string): JobPosition | null {
  return careerData.positionsSection.jobs.find((j) => j.slug === slug || j.id === slug) ?? null;
}
