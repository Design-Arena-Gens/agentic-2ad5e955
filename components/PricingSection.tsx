"use client";

import { useMemo, useState, useTransition } from "react";

type BillingCycle = "monthly" | "annual";

type PricingTier = {
  name: string;
  monthly: number;
  annual: number;
  features: string[];
  highlight?: boolean;
};

const tiers: PricingTier[] = [
  {
    name: "Launch",
    monthly: 89,
    annual: 69,
    features: [
      "Modern POS apps for iOS & Android",
      "Card, tap, QR, and BNPL processing",
      "Inventory sync across up to 3 locations",
      "Realtime reporting snapshots"
    ]
  },
  {
    name: "Scale",
    monthly: 189,
    annual: 149,
    highlight: true,
    features: [
      "Unlimited locations and staff accounts",
      "Advanced automations & scheduled payouts",
      "Retail analytics workspace with cohorting",
      "Priority fintech support and onboarding"
    ]
  },
  {
    name: "Enterprise",
    monthly: 0,
    annual: 0,
    features: [
      "Custom processing rates & revenue share",
      "Dedicated success manager & SI partners",
      "Enterprise-grade security & compliance",
      "Hardware leasing and global rollout"
    ]
  }
];

export function PricingSection() {
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [isPending, startTransition] = useTransition();

  const discount = useMemo(() => {
    if (cycle === "annual") {
      return "Save up to 18%";
    }
    return "Switch to annual to save";
  }, [cycle]);

  return (
    <section id="pricing" className="section-container" style={{ paddingBottom: "5rem" }}>
      <div className="section-heading">
        <h2>Transparent pricing that grows with you</h2>
        <p>Flexible subscription tiers backed by interchange optimization, so every swipe works hard for your margins.</p>
      </div>
      <div className="card" style={{ marginBottom: "2.5rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignItems: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", borderRadius: "999px", border: "1px solid rgba(92, 225, 230, 0.35)", padding: "0.35rem", background: "rgba(10, 12, 28, 0.85)" }}>
            {(["monthly", "annual"] as BillingCycle[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() =>
                  startTransition(() => {
                    setCycle(option);
                  })
                }
                style={{
                  border: "none",
                  borderRadius: "999px",
                  padding: "0.45rem 1.25rem",
                  background: cycle === option ? "linear-gradient(135deg, var(--accent), #60a5fa)" : "transparent",
                  color: cycle === option ? "#020617" : "var(--text-muted)",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "background 160ms ease, color 160ms ease",
                  minWidth: "110px"
                }}
              >
                {option === "annual" ? "Annual" : "Monthly"}
              </button>
            ))}
          </div>
          <span className="badge-ring" style={{ borderStyle: "dashed" }}>
            {isPending ? "Updating…" : discount}
          </span>
        </div>
      </div>
      <div className="grid grid-cols-3">
        {tiers.map((tier) => {
          const price = cycle === "annual" ? tier.annual : tier.monthly;
          const isEnterprise = price === 0;
          return (
            <article
              key={tier.name}
              className="card"
              style={{
                borderColor: tier.highlight ? "rgba(92, 225, 230, 0.5)" : "var(--border)",
                transform: tier.highlight ? "translateY(-6px)" : undefined,
                boxShadow: tier.highlight ? "0 20px 45px rgba(92, 225, 230, 0.25)" : undefined,
                display: "flex",
                flexDirection: "column",
                gap: "1.35rem"
              }}
            >
              {tier.highlight && <span className="badge-ring">Most popular</span>}
              <div>
                <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{tier.name}</h3>
                <p style={{ display: "flex", alignItems: "flex-end", gap: "0.35rem" }}>
                  <span style={{ fontSize: "2.25rem", fontWeight: 700 }}>
                    {isEnterprise ? "Custom" : `$${price}`}
                  </span>
                  {!isEnterprise && (
                    <span className="text-muted" style={{ marginBottom: "0.35rem" }}>
                      / {cycle === "annual" ? "month (billed yearly)" : "month"}
                    </span>
                  )}
                </p>
              </div>
              <ul style={{ display: "grid", gap: "0.75rem" }}>
                {tier.features.map((feature) => (
                  <li key={feature} className="text-muted" style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem" }}>
                    <span aria-hidden style={{ fontSize: "0.95rem", color: "var(--accent)" }}>
                      ●
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                className={`button ${tier.highlight ? "button-primary" : "button-secondary"}`}
                href="#cta"
                style={{ width: "100%", justifyContent: "center" }}
              >
                {isEnterprise ? "Talk to sales" : "Start free trial"}
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
