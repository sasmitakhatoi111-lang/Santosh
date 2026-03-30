import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { QuestionCard } from "@/components/question-card";
import { searchAll } from "@/lib/data";

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const query = searchParams.q ?? "";
  const results = await searchAll(query);

  return (
    <div className="grid" style={{ marginTop: "1rem" }}>
      <section className="card">
        <h1>Search</h1>
        <form action="/search">
          <input name="q" defaultValue={query} className="input" placeholder="Search questions and topics..." />
        </form>
        <p className="muted">Auto-suggestions can be implemented with a debounced API endpoint at /api/search/suggest.</p>
      </section>

      {query && (
        <>
          <section>
            <h2 className="section-title">Questions</h2>
            {results.questions.length === 0 ? <EmptyState title="No questions found" message="Try broader keywords." /> : (
              <div className="grid">{results.questions.map((q) => <QuestionCard key={q.id} question={q} />)}</div>
            )}
          </section>

          <section>
            <h2 className="section-title">Topics</h2>
            <div className="grid">
              {results.topics.length === 0 ? <EmptyState title="No topics found" message="Try a different term." /> : results.topics.map((topic) => (
                <Link key={topic.slug} href={`/t/${topic.slug}`} className="card">
                  <h3 style={{ marginTop: 0 }}>{topic.title}</h3>
                  <p className="muted" style={{ marginBottom: 0 }}>{topic.description}</p>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
