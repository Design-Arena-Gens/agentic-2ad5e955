export function Hero() {
  return (
    <header className="section-container" style={{ paddingTop: "4rem", paddingBottom: "4.5rem" }}>
      <div className="tag" style={{ marginBottom: "1.5rem" }}>
        <span role="img" aria-label="spark">
          ✨
        </span>
        Fintech-grade POS for scaling teams
      </div>
      <div style={{ maxWidth: "720px" }}>
        <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 3.75rem)", lineHeight: 1.1, marginBottom: "1.5rem" }}>
          Unlock every checkout with a smarter, faster POS
        </h1>
        <p className="tagline" style={{ marginBottom: "2.5rem", maxWidth: "520px" }}>
          NovaPOS puts payments, inventory, and analytics in one adaptive workspace that keeps revenue flowing
          across every store, pop-up, and channel.
        </p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        <a className="button button-primary" href="#pricing">
          Book live demo
        </a>
        <a className="button button-secondary" href="#features">
          Explore product tour
        </a>
      </div>
      <div className="stat-grid">
        <div className="stat">
          <h3>42%</h3>
          <p className="text-muted">Average increase in checkout conversion</p>
        </div>
        <div className="stat">
          <h3>11M+</h3>
          <p className="text-muted">Transactions cleared every month</p>
        </div>
        <div className="stat">
          <h3>99.99%</h3>
          <p className="text-muted">Uptime backed by our fintech partner network</p>
        </div>
      </div>
    </header>
  );
}
