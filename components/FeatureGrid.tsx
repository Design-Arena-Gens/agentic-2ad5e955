const featureCards = [
  {
    title: "Unified Payments",
    description: "Process card, tap, mobile wallet, and BNPL flows through one PCI-compliant network with instant settlement.",
    pill: "Fintech core"
  },
  {
    title: "Inventory Sync",
    description: "Keep every SKU, bundle, and location accurate in real-time with smart reordering triggers and alerts.",
    pill: "Realtime data"
  },
  {
    title: "Omnichannel Checkout",
    description: "Transition shoppers from web to store with saved carts, loyalty enrollment, and frictionless returns.",
    pill: "Unified cart"
  },
  {
    title: "Analytics Workspace",
    description: "Surface margin, velocity, and payment health in tailored dashboards for finance, ops, and store leads.",
    pill: "Insights AI"
  },
  {
    title: "Staff Controls",
    description: "Role-based permissions, biometric unlocks, and scripted flows to keep teams fast and compliant.",
    pill: "Guardrails"
  },
  {
    title: "Revenue Automation",
    description: "Automate payouts, reconciliations, and chargeback defense with configurable playbooks.",
    pill: "Workflow engine"
  }
];

export function FeatureGrid() {
  return (
    <section id="features" className="section-container" style={{ paddingBottom: "4.5rem" }}>
      <div className="section-heading">
        <h2>Launch a smarter POS stack in days, not months</h2>
        <p>Everything you need to run high-volume retail—from hardware to ledger—delivered as a cloud-native SaaS.</p>
      </div>
      <div className="grid grid-cols-3">
        {featureCards.map((feature) => (
          <article key={feature.title} className="card" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <span className="badge-ring" style={{ width: "max-content" }}>
              {feature.pill}
            </span>
            <h3 style={{ fontSize: "1.35rem" }}>{feature.title}</h3>
            <p className="text-muted" style={{ lineHeight: 1.6 }}>{feature.description}</p>
            <a href="#pricing" className="text-muted" style={{ fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              Learn more ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
