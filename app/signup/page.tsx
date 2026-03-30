export default function SignupPage() {
  return (
    <div className="card" style={{ marginTop: "1rem" }}>
      <h1>Create account</h1>
      <form className="grid">
        <input className="input" placeholder="Username" required />
        <input className="input" placeholder="Email" type="email" required />
        <input className="input" placeholder="Password" type="password" required />
        <button className="button">Sign up</button>
      </form>
    </div>
  );
}
