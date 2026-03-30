import Link from "next/link";
import type { QuestionCardData } from "@/lib/types";

export function QuestionCard({ question }: { question: QuestionCardData }) {
  return (
    <article className="card grid" style={{ gap: ".6rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: ".5rem", flexWrap: "wrap" }}>
        <Link href={`/t/${question.topic.slug}`} className="badge">{question.topic.title}</Link>
        <span className="muted">by <Link href={`/u/${question.author.username}`}>{question.author.username}</Link> · {new Date(question.createdAt).toLocaleString()}</span>
      </div>
      <h3 style={{ margin: 0 }}>
        <Link href={`/q/${question.slug}`}>{question.title}</Link>
      </h3>
      <p className="muted" style={{ margin: 0 }}>{question.description}</p>
      <div style={{ display: "flex", gap: ".4rem", flexWrap: "wrap" }}>
        {question.tags.map((tag) => (
          <Link key={tag} href={`/search?q=${encodeURIComponent(tag)}`} className="badge">#{tag}</Link>
        ))}
      </div>
      <div className="stat-row">
        <span>{question.answers} answers</span>
        <span>{question.likes} likes</span>
        <span>{question.views} views</span>
      </div>
    </article>
  );
}
