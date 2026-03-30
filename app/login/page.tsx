export default function LoginPage() {
  return (
    <div className="card" style={{ marginTop: "1rem" }}>
      <h1>Login</h1>
      <form className="grid">
        <input className="input" placeholder="Email" type="email" required />
        <input className="input" placeholder="Password" type="password" required />
        <button className="button">Login</button>
      </form>
    </div>
  );
}
