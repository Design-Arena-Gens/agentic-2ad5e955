import Link from "next/link";

export function Header() {
  return (
    <nav>
      <div className="nav-inner">
        <Link href="#" className="badge-ring">
          NovaPOS
        </Link>
        <div className="nav-links">
          <Link href="#features">Features</Link>
          <Link href="#pricing">Pricing</Link>
          <Link href="#testimonials">Stories</Link>
          <Link href="#faq">FAQ</Link>
        </div>
        <div className="nav-links" style={{ gap: "0.75rem" }}>
          <Link href="#" className="text-muted">
            Sign in
          </Link>
          <Link href="#pricing" className="button button-primary" style={{ padding: "0.65rem 1.15rem" }}>
            Start demo
          </Link>
        </div>
      </div>
    </nav>
  );
}
