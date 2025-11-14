export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="section-container">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          alignItems: "flex-start"
        }}
      >
        <span className="badge-ring">NovaPOS</span>
        <p className="text-muted" style={{ maxWidth: "560px", lineHeight: 1.6 }}>
          NovaPOS is the unified fintech platform powering frictionless checkouts, automated reconciliation, and
          real-time intelligence for ambitious retail brands.
        </p>
        <p>© {currentYear} NovaPOS Technologies. Payments by Nova Financial Services LLC.</p>
      </div>
    </footer>
  );
}
