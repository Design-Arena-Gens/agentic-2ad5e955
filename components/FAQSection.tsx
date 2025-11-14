"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Can we migrate from our existing POS without downtime?",
    answer:
      "Yes. NovaPOS includes a guided migration playbook with data import tooling, sandbox rehearsals, and weekend cutover windows managed by our fintech success team."
  },
  {
    question: "How does NovaPOS handle compliance and security?",
    answer:
      "We are PCI DSS Level 1 compliant, offer P2PE with supported hardware, and provide granular role controls, SSO, audit logs, and region-specific data residency options."
  },
  {
    question: "What hardware do you support?",
    answer:
      "NovaPOS runs on iPadOS, Android tablets, and dedicated touch terminals. We ship certified card readers, printers, and cash drawers or integrate with leading third-party devices."
  },
  {
    question: "Can we connect NovaPOS to our ERP or OMS?",
    answer:
      "Absolutely. Use our GraphQL and webhooks layer to connect into ERPs, CRMs, or custom data warehouses. Our team can assist with partner integrations."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-container" style={{ paddingBottom: "4.5rem" }}>
      <div className="section-heading">
        <h2>Answers for fast-moving retail teams</h2>
        <p>Everything you need to know before upgrading your POS fleet.</p>
      </div>
      <div className="card" style={{ padding: "2.25rem" }}>
        {faqs.map((faq, index) => {
          const isOpen = index === openIndex;
          return (
            <div key={faq.question} className="faq-item">
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="faq-question"
                style={{
                  background: "none",
                  border: "none",
                  color: "inherit",
                  fontSize: "1.05rem"
                }}
                type="button"
              >
                {faq.question}
                <span style={{ color: "var(--accent)", fontSize: "1.5rem" }}>{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && <p className="faq-answer">{faq.answer}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
