"use client";

import { useEffect, useMemo, useState } from "react";

type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "NovaPOS let us stand up six pop-up concepts in eight weeks. Payments, loyalty, and live inventory just worked everywhere.",
    author: "Linh Tran",
    role: "COO, Orbit Streetwear"
  },
  {
    quote:
      "We finally have a single ledger from store to ecommerce. Reconciliation that used to take days is down to minutes.",
    author: "Gerard Mills",
    role: "VP Finance, Haven Markets"
  },
  {
    quote:
      "Chargeback automation alone paid for the rollout. The team loves the speed, and we love the compliance controls.",
    author: "Priya Desai",
    role: "Head of Retail Ops, Nectar Beauty"
  }
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const activeTestimonial = useMemo(() => testimonials[activeIndex], [activeIndex]);

  return (
    <section id="testimonials" className="section-container" style={{ paddingBottom: "4.75rem" }}>
      <div className="section-heading">
        <h2>Retail operators ship faster on NovaPOS</h2>
        <p>From boutique pioneers to global chains, our customers unlock velocity at every checkout.</p>
      </div>
      <div className="grid grid-cols-3" style={{ alignItems: "stretch" }}>
        {testimonials.map((testimonial, index) => (
          <article
            key={testimonial.author}
            className="testimonial-card"
            style={{
              borderColor: index === activeIndex ? "rgba(92, 225, 230, 0.55)" : "rgba(255, 255, 255, 0.12)",
              transform: index === activeIndex ? "translateY(-4px)" : undefined,
              opacity: index === activeIndex ? 1 : 0.7,
              transition: "all 200ms ease"
            }}
            onMouseEnter={() => setActiveIndex(index)}
          >
            <p style={{ lineHeight: 1.7 }}>{testimonial.quote}</p>
            <div className="testimonial-author">
              <div>
                <p style={{ fontWeight: 600 }}>{testimonial.author}</p>
                <p className="text-muted" style={{ fontSize: "0.9rem" }}>
                  {testimonial.role}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="indicator-dots" aria-hidden>
        {testimonials.map((_, index) => (
          <button
            key={index}
            type="button"
            className={index === activeIndex ? "active" : undefined}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show testimonial ${index + 1}`}
          />
        ))}
      </div>
      <div className="card" style={{ marginTop: "3rem", display: "grid", gap: "0.5rem", textAlign: "center" }}>
        <span className="badge-ring" style={{ justifySelf: "center" }}>
          Live authorization health
        </span>
        <strong style={{ fontSize: "2rem" }}>99.99%</strong>
        <p className="text-muted">Global uptime powered by NovaPOS fintech mesh routing.</p>
      </div>
    </section>
  );
}
