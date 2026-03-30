import Link from "next/link";
import { QuestionCard } from "@/components/question-card";
import { getLatestQuestions, getPopularTopics, getTrendingQuestions } from "@/lib/data";

export default async function HomePage() {
  const [trending, latest, topics] = await Promise.all([
    getTrendingQuestions(),
    getLatestQuestions(),
    getPopularTopics()
  ]);

  return (
    <div className="grid" style={{ marginTop: "1rem" }}>
      <section>
        <h2 className="section-title">Trending Questions</h2>
        <div className="grid">{trending.map((q) => <QuestionCard key={q.id} question={q} />)}</div>
      </section>

      <section className="card">
        <h2 className="section-title">Popular Topics</h2>
        <div style={{ display: "flex", gap: ".7rem", flexWrap: "wrap" }}>
          {topics.map((topic) => (
            <Link key={topic.slug} href={`/t/${topic.slug}`} className="badge">{topic.title}</Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Latest Questions</h2>
        <div className="grid">{latest.map((q) => <QuestionCard key={q.id} question={q} />)}</div>
      </section>
    </div>
  );
}
