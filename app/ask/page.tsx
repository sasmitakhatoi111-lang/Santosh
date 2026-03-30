export default function AskPage() {
  return (
    <div className="card" style={{ marginTop: "1rem" }}>
      <h1>Ask a question</h1>
      <form className="grid" action="/api/questions" method="post">
        <label>
          Title
          <input className="input" name="title" required maxLength={160} />
        </label>
        <label>
          Description
          <textarea className="textarea" name="description" rows={6} required />
        </label>
        <label>
          Topic
          <select className="select" name="topic" required>
            <option value="nextjs">Next.js</option>
            <option value="seo">SEO</option>
            <option value="postgresql">PostgreSQL</option>
            <option value="system-design">System Design</option>
          </select>
        </label>
        <label>
          Tags (comma-separated)
          <input className="input" name="tags" placeholder="nextjs, seo, schema" />
        </label>
        <button className="button" type="submit">Publish question</button>
      </form>
    </div>
  );
}
