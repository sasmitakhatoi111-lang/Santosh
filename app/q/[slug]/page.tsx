import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/empty-state";
import { getQuestionBySlug, getRelatedQuestions } from "@/lib/data";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const question = await getQuestionBySlug(params.slug);
  if (!question) return { title: "Question not found" };

  return {
    title: question.title,
    description: question.description,
    alternates: { canonical: `https://fokoro.com/q/${question.slug}` },
    openGraph: {
      title: question.title,
      description: question.description,
      url: `https://fokoro.com/q/${question.slug}`,
      type: "article"
    }
  };
}

export default async function QuestionPage({ params }: { params: { slug: string } }) {
  const question = await getQuestionBySlug(params.slug);
  if (!question) notFound();

  const related = await getRelatedQuestions(question.slug);
  const answers = [
    { id: "a1", body: "Use dedicated JSON-LD scripts for QAPage and BreadcrumbList plus canonical URLs.", votes: 42, isAccepted: true, user: "eva" },
    { id: "a2", body: "Sort accepted first, then votes, and include internal links to topic hubs.", votes: 35, isAccepted: false, user: "nolan" }
  ].sort((a, b) => Number(b.isAccepted) - Number(a.isAccepted) || b.votes - a.votes);

  const qaSchema = {
    '@context': 'https://schema.org',
    '@type': 'QAPage',
    mainEntity: {
      '@type': 'Question',
      name: question.title,
      text: question.description,
      answerCount: answers.length
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fokoro.com/' },
      { '@type': 'ListItem', position: 2, name: question.topic.title, item: `https://fokoro.com/t/${question.topic.slug}` },
      { '@type': 'ListItem', position: 3, name: question.title, item: `https://fokoro.com/q/${question.slug}` }
    ]
  };

  return (
    <article className="grid" style={{ marginTop: "1rem" }}>
      <nav className="muted" style={{ fontSize: ".9rem" }}>
        <Link href="/">Home</Link> &gt; <Link href={`/t/${question.topic.slug}`}>{question.topic.title}</Link> &gt; {question.title}
      </nav>

      <section className="card">
        <h1>{question.title}</h1>
        <p>{question.description}</p>
        <div className="stat-row"><span>{question.likes} likes</span><span>{question.answers} answers</span><span>{question.views} views</span></div>
      </section>

      <section className="grid">
        <h2 className="section-title">Answers</h2>
        {answers.map((answer, index) => (
          <div key={answer.id} className="card">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>{answer.user}</strong>
              <div style={{ display: "flex", gap: ".5rem" }}>
                {answer.isAccepted && <span className="badge">Accepted answer</span>}
                {index === 0 && !answer.isAccepted && <span className="badge">Top voted</span>}
              </div>
            </div>
            <p>{answer.body}</p>
            <div className="stat-row"><span>{answer.votes} votes</span><button className="button">Upvote</button><button className="tab">Downvote</button></div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="section-title">Related Questions</h2>
        <div className="grid">
          {related.length === 0 ? (
            <EmptyState title="No related questions yet" message="More questions in this topic will appear here." />
          ) : (
            related.map((item) => (
              <Link key={item.id} href={`/q/${item.slug}`} className="card">{item.title}</Link>
            ))
          )}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(qaSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </article>
  );
}
