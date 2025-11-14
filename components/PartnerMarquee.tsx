const partners = ["Stripe", "Shopify", "Square", "Adyen", "Pine Labs", "Lightspeed", "QuickBooks", "Oracle"];

export function PartnerMarquee() {
  return (
    <section className="section-container" style={{ paddingBottom: "3.5rem" }}>
      <div className="card" style={{ padding: "1.75rem", overflow: "hidden" }}>
        <p className="text-muted" style={{ marginBottom: "1.25rem", textTransform: "uppercase", letterSpacing: "0.18em", fontSize: "0.75rem" }}>
          Trusted integrations
        </p>
        <div style={{ display: "flex", overflow: "hidden" }}>
          <div className="partner-marquee">
            {partners.concat(partners).map((partner, idx) => (
              <span key={`${partner}-${idx}`} style={{ fontFamily: "var(--font-alt)", fontSize: "1rem", letterSpacing: "0.08em" }}>
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
