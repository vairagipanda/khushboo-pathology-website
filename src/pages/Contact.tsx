import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { SITE, fullAddress, waLink } from "../data/site";
import {
  IconCalendar,
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
  IconWhatsApp,
} from "../components/Icons";

export const Contact = () => (
  <>
    <Seo
      title="Contact Us | Khushboo Pathology"
      description="Visit Khushboo Pathology or reach us on phone, WhatsApp or email. See our address, opening hours and directions. Home sample collection available."
      path="/contact"
    />

    <section className="page-hero">
      <div className="shell">
        <span className="eyebrow">Contact</span>
        <h1>We're easy to reach</h1>
        <p>
          Walk in during working hours, call us, or simply drop a WhatsApp message —
          whichever is easiest for you.
        </p>
      </div>
    </section>

    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">Reach us</span>
          <h2>Phone, address, email and timings</h2>
        </div>
        <div className="contact-grid">
          <div className="card contact-card">
            <div className="card__icon" style={{ color: "var(--accent)" }}>
              <IconPhone size={24} />
            </div>
            <h3>Phone &amp; WhatsApp</h3>
            <p style={{ marginBottom: "0.6rem" }}>
              Call for queries, or message us anytime — we reply during working hours.
            </p>
            <a href={`tel:${SITE.phoneDisplay.replace(/\s/g, "")}`}>{SITE.phoneDisplay}</a>
            <a
              href={waLink("Hello Khushboo Pathology, I have a question.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp →
            </a>
          </div>

          <div className="card contact-card">
            <div className="card__icon" style={{ color: "var(--accent)" }}>
              <IconPin size={24} />
            </div>
            <h3>Visit our lab</h3>
            <p style={{ marginBottom: "0.6rem" }}>{fullAddress()}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${SITE.name} ${fullAddress()}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions →
            </a>
          </div>

          <div className="card contact-card">
            <div className="card__icon" style={{ color: "var(--accent)" }}>
              <IconMail size={24} />
            </div>
            <h3>Email</h3>
            <p style={{ marginBottom: "0.6rem" }}>
              For reports, corporate tie-ups and physician queries.
            </p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
        </div>

        <div className="grid grid--2" style={{ marginTop: "1.3rem" }}>
          <div className="card">
            <div className="card__icon" style={{ color: "var(--accent)" }}>
              <IconClock size={24} />
            </div>
            <h3>Opening hours</h3>
            <table className="hours">
              <tbody>
                {SITE.hours.map((h) => (
                  <tr key={h.days}>
                    <td>{h.days}</td>
                    <td>{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ marginTop: "0.9rem", fontSize: "0.85rem", color: "var(--text-faint)" }}>
              Early-morning slots are reserved for fasting tests. Home collection
              follows the same hours.
            </p>
          </div>

          <div className="map-placeholder">
            <IconPin size={34} />
            <strong>Map coming soon</strong>
            <span style={{ fontSize: "0.88rem" }}>
              Once you share your exact location pin, embed your Google Maps link here
              — patients can then navigate to the lab in one tap.
            </span>
          </div>
        </div>
      </div>
    </section>

    <section className="section section--tint">
      <div className="shell">
        <div className="cta-band">
          <div>
            <h2>Prefer to just book a slot?</h2>
            <p>Skip the calls — reserve your test date and time in under a minute.</p>
          </div>
          <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
            <Link to="/book-appointment" className="btn btn--gold btn--lg">
              <IconCalendar size={19} /> Book an Appointment
            </Link>
            <a
              href={waLink("Hello Khushboo Pathology, I would like to book a test.")}
              className="btn btn--whatsapp btn--lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconWhatsApp size={19} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  </>
);
