import type { QuestionCardData } from "@/lib/types";

export const topics = [
  { slug: "nextjs", title: "Next.js", description: "SSR, routing, and full-stack React architecture." },
  { slug: "seo", title: "SEO", description: "Technical SEO, schema markup, and ranking strategy." },
  { slug: "postgresql", title: "PostgreSQL", description: "Indexes, query tuning, and data modeling." },
  { slug: "system-design", title: "System Design", description: "Scalable architecture and reliability." }
];

export const questions: QuestionCardData[] = [
  {
    id: "1",
    slug: "how-to-optimize-nextjs-qapage-schema",
    title: "How do I optimize QAPage schema in Next.js for rich results?",
    description: "I want schema + canonical + OG done right for question pages.",
    topic: { slug: "seo", title: "SEO" },
    author: { username: "mira" },
    createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
    likes: 22,
    answers: 5,
    views: 482,
    tags: ["nextjs", "schema", "seo"]
  },
  {
    id: "2",
    slug: "aurora-postgresql-indexing-for-slug-and-created-at",
    title: "Best Aurora PostgreSQL indexing strategy for slugs and feeds?",
    description: "Need low-latency for /q/{slug}, /t/{topic}, and feed ranking.",
    topic: { slug: "postgresql", title: "PostgreSQL" },
    author: { username: "santosh" },
    createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    likes: 14,
    answers: 3,
    views: 310,
    tags: ["postgresql", "indexing", "performance"]
  },
  {
    id: "3",
    slug: "how-to-design-for-you-feed-ranking",
    title: "How should I design a " + '"For You"' + " ranking formula that balances quality and recency?",
    description: "Using Likes×3 + Answers×5 + recency. Looking for anti-gaming ideas.",
    topic: { slug: "system-design", title: "System Design" },
    author: { username: "lina" },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
    likes: 35,
    answers: 7,
    views: 911,
    tags: ["ranking", "recommendation", "feeds"]
  }
];
