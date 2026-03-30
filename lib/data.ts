import { unstable_cache } from "next/cache";
import type { QuestionCardData } from "@/lib/types";
import { questions, topics } from "@/lib/mock-data";

const hoursOld = (iso: string) => (Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60);

export const feedScore = (q: QuestionCardData) => q.likes * 3 + q.answers * 5 + Math.max(0, 48 - hoursOld(q.createdAt));

export const getTrendingQuestions = unstable_cache(async () => {
  return [...questions].sort((a, b) => feedScore(b) - feedScore(a)).slice(0, 6);
}, ["trending"], { revalidate: 60 });

export const getLatestQuestions = unstable_cache(async () => {
  return [...questions].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 12);
}, ["latest"], { revalidate: 30 });

export const getPopularTopics = unstable_cache(async () => {
  return topics;
}, ["topics"], { revalidate: 300 });

export async function getQuestionBySlug(slug: string) {
  return questions.find((q) => q.slug === slug) ?? null;
}

export async function getRelatedQuestions(slug: string) {
  const source = await getQuestionBySlug(slug);
  if (!source) return [];
  return questions
    .filter((q) => q.slug !== slug)
    .map((q) => {
      const tagOverlap = q.tags.filter((t) => source.tags.includes(t)).length;
      const topicBoost = q.topic.slug === source.topic.slug ? 2 : 0;
      return { ...q, relatedScore: tagOverlap * 2 + topicBoost };
    })
    .sort((a, b) => b.relatedScore - a.relatedScore)
    .slice(0, 8);
}

export async function searchAll(query: string) {
  const q = query.toLowerCase().trim();
  if (!q) return { questions: [], topics: [] };

  return {
    questions: questions.filter((x) => `${x.title} ${x.description} ${x.tags.join(" ")}`.toLowerCase().includes(q)),
    topics: topics.filter((x) => `${x.title} ${x.description}`.toLowerCase().includes(q))
  };
}
