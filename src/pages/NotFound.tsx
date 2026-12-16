import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";

export const NotFound = () => (
  <>
    <Seo
      title="Page Not Found | Khushboo Pathology"
      description="The page you were looking for does not exist."
      path="/404"
    />
    <section className="section" style={{ textAlign: "center", paddingBlock: "6rem" }}>
      <div className="shell">
        <span className="eyebrow">Error 404</span>
        <h1>This page seems to be missing</h1>
        <p style={{ color: "var(--text-soft)", maxWidth: "32rem", margin: "0 auto 2rem" }}>
          The link may be old or mistyped. Head back home, or book your test directly.
        </p>
        <div style={{ display: "flex", gap: "0.8rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/" className="btn btn--primary">Go to Home</Link>
          <Link to="/book-appointment" className="btn btn--gold">Book an Appointment</Link>
        </div>
      </div>
    </section>
  </>
);
