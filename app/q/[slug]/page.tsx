import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/empty-state";
import { getQuestionBySlug, getRelatedQuestions } from "@/lib/data";
import { safeJsonLd, toAbsoluteUrl } from "@/lib/site";

function buildQuestionDescription(description: string) {
  const plain = description.replace(/\s+/g, " ").trim();
  return plain.length > 160 ? `${plain.slice(0, 157)}...` : plain;
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const question = await getQuestionBySlug(params.slug);
  if (!question) {
    return {
      title: "Question not found",
      description: "The requested question could not be found.",
      alternates: { canonical: toAbsoluteUrl(`/q/${params.slug}`) }
    };
  }

  const canonical = toAbsoluteUrl(`/q/${question.slug}`);
  const description = buildQuestionDescription(question.description);

  return {
    title: `${question.title} | ${question.topic.title} Q&A`,
    description,
    alternates: { canonical },
    openGraph: {
      title: question.title,
      description,
      url: canonical,
      type: "article"
    },
    twitter: {
      card: "summary_large_image",
      title: question.title,
      description
    }
  };
}

export default async function QuestionPage({ params }: { params: { slug: string } }) {
  const question = await getQuestionBySlug(params.slug);
  if (!question) notFound();

  const related = await getRelatedQuestions(question.slug);
  const answers = [
    {
      id: "a1",
      body: "Use dedicated JSON-LD scripts for QAPage and BreadcrumbList plus canonical URLs.",
      votes: 42,
      isAccepted: true,
      user: "eva",
      datePublished: new Date(Date.now() - 1000 * 60 * 30).toISOString()
    },
    {
      id: "a2",
      body: "Sort accepted first, then votes, and include internal links to topic hubs.",
      votes: 35,
      isAccepted: false,
      user: "nolan",
      datePublished: new Date(Date.now() - 1000 * 60 * 10).toISOString()
    }
  ].sort((a, b) => Number(b.isAccepted) - Number(a.isAccepted) || b.votes - a.votes);

  const acceptedAnswer = answers.find((answer) => answer.isAccepted);
  const suggestedAnswer = answers.filter((answer) => !answer.isAccepted);

  const canonical = toAbsoluteUrl(`/q/${question.slug}`);
  const qaSchema = {
    "@context": "https://schema.org",
    "@type": "QAPage",
    mainEntity: {
      "@type": "Question",
      name: question.title,
      text: question.description,
      datePublished: question.createdAt,
      author: {
        "@type": "Person",
        name: question.author.username,
        url: toAbsoluteUrl(`/u/${question.author.username}`)
      },
      answerCount: answers.length,
      acceptedAnswer: acceptedAnswer
        ? {
            "@type": "Answer",
            text: acceptedAnswer.body,
            datePublished: acceptedAnswer.datePublished,
            upvoteCount: acceptedAnswer.votes,
            author: {
              "@type": "Person",
              name: acceptedAnswer.user,
              url: toAbsoluteUrl(`/u/${acceptedAnswer.user}`)
            }
          }
        : undefined,
      suggestedAnswer: suggestedAnswer.map((answer) => ({
        "@type": "Answer",
        text: answer.body,
        datePublished: answer.datePublished,
        upvoteCount: answer.votes,
        author: {
          "@type": "Person",
          name: answer.user,
          url: toAbsoluteUrl(`/u/${answer.user}`)
        }
      }))
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: toAbsoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: question.topic.title, item: toAbsoluteUrl(`/t/${question.topic.slug}`) },
      { "@type": "ListItem", position: 3, name: question.title, item: canonical }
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
        <div className="stat-row">
          <span>{question.likes} likes</span>
          <span>{question.answers} answers</span>
          <span>{question.views} views</span>
        </div>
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
            <div className="stat-row">
              <span>{answer.votes} votes</span>
              <span>{new Date(answer.datePublished).toLocaleString()}</span>
              <button className="button">Upvote</button>
              <button className="tab">Downvote</button>
            </div>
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
              <Link key={item.id} href={`/q/${item.slug}`} className="card">
                {item.title}
              </Link>
            ))
          )}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(qaSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }} />
    </article>
  );
}
