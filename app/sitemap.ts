import type { MetadataRoute } from "next";
import { getLatestQuestions, getPopularTopics } from "@/lib/data";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [questions, topics] = await Promise.all([getLatestQuestions(), getPopularTopics()]);

  const base = getSiteUrl();
  return [
    { url: base, priority: 1, changeFrequency: "hourly" },
    { url: `${base}/community`, priority: 0.9, changeFrequency: "hourly" },
    { url: `${base}/search`, priority: 0.7, changeFrequency: "daily" },
    ...questions.map((q) => ({ url: `${base}/q/${q.slug}`, priority: 0.85, changeFrequency: "daily" as const })),
    ...topics.map((t) => ({ url: `${base}/t/${t.slug}`, priority: 0.8, changeFrequency: "daily" as const }))
  ];
}
