import Link from "next/link";
import { QuestionCard } from "@/components/question-card";
import { DeleteButton } from "@/components/delete-button";
import { getLatestQuestions } from "@/lib/data";

export default async function UserProfilePage({ params }: { params: { username: string } }) {
  const questions = await getLatestQuestions();
  const ownQuestions = questions.filter((q) => q.author.username === params.username);

  return (
    <div className="grid" style={{ marginTop: "1rem" }}>
      <section className="card">
        <h1>@{params.username}</h1>
        <p className="muted">Reputation: {ownQuestions.length * 10 + 120}</p>
      </section>

      <section>
        <h2 className="section-title">Questions</h2>
        <div className="grid">{ownQuestions.map((q) => <QuestionCard key={q.id} question={q} />)}</div>
      </section>

      <section className="card">
        <DeleteButton label="Delete draft content" />

        <h2 className="section-title">Answers</h2>
        <ul>
          <li><Link href="/q/how-to-optimize-nextjs-qapage-schema">Answer on QAPage optimization</Link></li>
        </ul>
      </section>

      <section className="card">
        <DeleteButton label="Delete draft content" />

        <h2 className="section-title">Activity history</h2>
        <ul>
          <li>Upvoted a question in SEO · 2h ago</li>
          <li>Followed topic: Next.js · 4h ago</li>
          <li>Asked a new question · 1d ago</li>
        </ul>
      </section>
    </div>
  );
}
