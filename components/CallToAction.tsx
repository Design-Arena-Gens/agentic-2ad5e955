export function CallToAction() {
  return (
    <section id="cta" className="section-container" style={{ paddingBottom: "4rem" }}>
      <div className="cta-bar">
        <div style={{ maxWidth: "520px" }}>
          <h3 style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>Ready to modernize every checkout?</h3>
          <p className="text-muted">
            Book a 30-minute session with our fintech specialists to map NovaPOS to your retail blueprint. Walk away
            with a rollout plan and hardware recommendations tailored to your footprint.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
          <a className="button button-primary" href="mailto:hello@novapos.io">
            Talk to an expert
          </a>
          <a className="button button-secondary" href="#pricing">
            Compare plans
          </a>
        </div>
      </div>
    </section>
  );
}
