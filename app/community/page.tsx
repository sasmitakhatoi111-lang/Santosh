import Link from "next/link";
import { QuestionCard } from "@/components/question-card";
import { EmptyState } from "@/components/empty-state";
import { feedScore, getLatestQuestions } from "@/lib/data";

type Tab = "for-you" | "following" | "explore";

export default async function CommunityPage({ searchParams }: { searchParams: { tab?: Tab } }) {
  const tab: Tab = searchParams.tab ?? "for-you";
  const questions = await getLatestQuestions();

  const ranked = [...questions].sort((a, b) => feedScore(b) - feedScore(a));
  const following = questions.filter((q) => ["seo", "nextjs"].includes(q.topic.slug));
  const explore = [...questions].sort((a, b) => b.views - a.views);

  const data = tab === "following" ? following : tab === "explore" ? explore : ranked;

  return (
    <div style={{ marginTop: "1rem" }}>
      <h1>Community Feed</h1>
      <p className="muted">Discover high-quality questions with SEO-focused internal linking.</p>
      <div className="tab-row">
        <Link href="/community?tab=for-you" className={`tab ${tab === "for-you" ? "active" : ""}`}>For You</Link>
        <Link href="/community?tab=following" className={`tab ${tab === "following" ? "active" : ""}`}>Following</Link>
        <Link href="/community?tab=explore" className={`tab ${tab === "explore" ? "active" : ""}`}>Explore</Link>
      </div>
      <div className="grid">
        {data.length > 0 ? data.map((q) => <QuestionCard key={q.id} question={q} />) : <EmptyState title="No questions yet" message="Follow topics or ask the first question to personalize your feed." />}
      </div>
    </div>
  );
}
