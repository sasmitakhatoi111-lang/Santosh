import Link from "next/link";

export function Header() {
  return (
    <header className="card" style={{ borderRadius: 0, borderLeft: 0, borderRight: 0 }}>
      <div className="container nav">
        <Link href="/" style={{ fontWeight: 800, fontSize: "1.2rem" }}>
          Fokoro<span style={{ color: "#4f46e5" }}>.com</span>
        </Link>
        <nav className="nav-links">
          <Link href="/community">Community</Link>
          <Link href="/ask">Ask Question</Link>
          <Link href="/search">Search</Link>
          <Link href="/login">Login</Link>
          <Link href="/signup" className="button">Sign up</Link>
        </nav>
      </div>
    </header>
  );
}
