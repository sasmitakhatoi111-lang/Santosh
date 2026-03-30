"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="card" style={{ marginTop: "1rem" }}>
      <h2>Something went wrong</h2>
      <p className="muted">{error.message}</p>
      <button className="button" onClick={reset}>Try again</button>
    </div>
  );
}
