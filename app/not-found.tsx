import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card" style={{ marginTop: "1rem" }}>
      <h1>404 - Not Found</h1>
      <p className="muted">The content you requested does not exist or was removed.</p>
      <Link href="/" className="button">Go Home</Link>
    </div>
  );
}
