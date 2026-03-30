import { unstable_cache } from "next/cache";
import type { QuestionCardData } from "@/lib/types";
import { questions, topics } from "@/lib/mock-data";

const hoursOld = (iso: string) => (Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60);

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "how", "i", "in", "is", "it", "of", "on", "or", "that", "the", "to", "what", "with", "you"
]);

const tokenize = (input: string) =>
  input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));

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

  const sourceKeywords = new Set(tokenize(`${source.title} ${source.description} ${source.tags.join(" ")}`));

  return questions
    .filter((q) => q.slug !== slug)
    .map((q) => {
      const candidateKeywords = tokenize(`${q.title} ${q.description} ${q.tags.join(" ")}`);
      const keywordMatches = candidateKeywords.filter((keyword) => sourceKeywords.has(keyword)).length;
      const topicMatch = q.topic.slug === source.topic.slug ? 5 : 0;
      const tagOverlap = q.tags.filter((tag) => source.tags.includes(tag)).length;
      const score = topicMatch + keywordMatches * 2 + tagOverlap;
      return { ...q, relatedScore: score };
    })
    .filter((q) => q.relatedScore > 0)
    .sort((a, b) => b.relatedScore - a.relatedScore || +new Date(b.createdAt) - +new Date(a.createdAt))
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
