import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { SERVICES } from "../data/services";
import { IconCalendar, ServiceIcon } from "../components/Icons";

export const Services = () => (
  <>
    <Seo
      title="Services & Tests | Khushboo Pathology"
      description="Full list of pathology services — blood tests, diabetes and thyroid profiles, lipid, LFT, KFT, urine tests, vitamin panels, fever panels, health packages and home sample collection."
      path="/services"
    />

    <section className="page-hero">
      <div className="shell">
        <span className="eyebrow">Services</span>
        <h1>Tests &amp; diagnostic services</h1>
        <p>
          Routine investigations, speciality panels and preventive packages — all
          performed under strict quality controls. Tests marked * are processed with
          our accredited partner laboratory.
        </p>
      </div>
    </section>

    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">Complete test menu</span>
          <h2>Every panel we offer, at a glance</h2>
        </div>
        <div className="grid grid--2">
          {SERVICES.map((s) => (
            <article key={s.id} id={s.id} className="card" style={{ scrollMarginTop: "96px" }}>
              <div className="card__icon" style={{ color: "var(--accent)" }}>
                <ServiceIcon icon={s.icon} />
              </div>
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              <ul className="card__tests" aria-label={`Tests included in ${s.name}`}>
                {s.tests.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p style={{ marginTop: "1.6rem", fontSize: "0.85rem", color: "var(--text-faint)" }}>
          Don't see the test you need? Message us — we can arrange most special
          investigations through our partner laboratory network.
        </p>
      </div>
    </section>

    <section className="section section--tint">
      <div className="shell">
        <div className="cta-band">
          <div>
            <h2>Ready to book your test?</h2>
            <p>
              Pick a date and time slot that suits you — including early-morning
              fasting slots and home collection visits.
            </p>
          </div>
          <Link to="/book-appointment" className="btn btn--gold btn--lg">
            <IconCalendar size={19} /> Book an Appointment
          </Link>
        </div>
      </div>
    </section>
  </>
);
