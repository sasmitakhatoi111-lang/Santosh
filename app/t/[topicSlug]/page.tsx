import { EmptyState } from "@/components/empty-state";
import { QuestionCard } from "@/components/question-card";
import { getLatestQuestions, getPopularTopics } from "@/lib/data";

export default async function TopicPage({ params }: { params: { topicSlug: string } }) {
  const [questions, topics] = await Promise.all([getLatestQuestions(), getPopularTopics()]);
  const topic = topics.find((x) => x.slug === params.topicSlug);

  if (!topic) {
    return <EmptyState title="Topic not found" message="Try exploring another topic from the homepage." />;
  }

  const topicQuestions = questions.filter((q) => q.topic.slug === params.topicSlug);

  return (
    <div className="grid" style={{ marginTop: "1rem" }}>
      <section className="card">
        <h1>{topic.title}</h1>
        <p>{topic.description}</p>
        <div className="stat-row"><span>{topicQuestions.length} questions</span></div>
      </section>

      <section>
        <h2 className="section-title">Newest questions</h2>
        <div className="grid">{topicQuestions.map((q) => <QuestionCard key={q.id} question={q} />)}</div>
      </section>

      <section className="grid grid-2">
        <div>
          <h2 className="section-title">Most answered</h2>
          <div className="grid">{[...topicQuestions].sort((a, b) => b.answers - a.answers).map((q) => <QuestionCard key={q.id} question={q} />)}</div>
        </div>
        <div>
          <h2 className="section-title">Unanswered questions</h2>
          <div className="grid">
            {topicQuestions.filter((q) => q.answers === 0).length === 0 ? (
              <EmptyState title="No unanswered questions" message="This topic has healthy answer coverage." />
            ) : (
              topicQuestions.filter((q) => q.answers === 0).map((q) => <QuestionCard key={q.id} question={q} />)
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
