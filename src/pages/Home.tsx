import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { SERVICES, TIME_SLOTS } from "../data/services";
import { SITE, fullAddress, waLink } from "../data/site";
import {
  IconArrowLeft,
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
  IconReport,
  IconShield,
  IconStar,
  IconUser,
  IconWhatsApp,
  ServiceIcon,
} from "../components/Icons";

const FEATURED_SERVICES = [
  { service: SERVICES[0], img: "/images/service-blood.jpg" },
  { service: SERVICES[1], img: "/images/service-diabetes.jpg" },
  { service: SERVICES[2], img: "/images/service-thyroid.jpg" },
  { service: SERVICES[3], img: "/images/service-lipid.jpg" },
];

const PATIENT_STORIES = [
  {
    name: "Rajesh Verma",
    initials: "RV",
    quote:
      "Booked a fasting blood sugar and lipid profile on WhatsApp at night — the phlebotomist arrived right on time at 7 AM and we had verified reports by afternoon.",
  },
  {
    name: "Ananya Sen",
    initials: "AS",
    quote:
      "Very gentle with my elderly mother during home sample collection. Clean sterile kits, polite staff, and transparent pricing with zero hidden charges.",
  },
  {
    name: "Suresh Nair",
    initials: "SN",
    quote:
      "A clean, modern diagnostic centre with accurate reporting that our family doctor trusts. Getting reports directly on WhatsApp makes follow-ups effortless.",
  },
  {
    name: "Priya Chakraborty",
    initials: "PC",
    quote:
      "Needed an urgent thyroid and CBC panel. The lab guided us clearly on preparation and delivered the double-checked report the very same day.",
  },
];

const WaveToMaroon = () => (
  <div className="wave-sep" aria-hidden="true" style={{ background: "var(--bg)" }}>
    <svg viewBox="0 0 1440 68" preserveAspectRatio="none">
      <path
        d="M0,36 C260,72 520,0 840,28 C1120,52 1300,14 1440,24 L1440,68 L0,68 Z"
        fill="var(--maroon-800)"
      />
    </svg>
  </div>
);

const WaveToCream = () => (
  <div className="wave-sep" aria-hidden="true" style={{ background: "var(--maroon-900)" }}>
    <svg viewBox="0 0 1440 68" preserveAspectRatio="none">
      <path
        d="M0,26 C320,64 620,2 960,34 C1200,56 1340,20 1440,14 L1440,68 L0,68 Z"
        fill="var(--bg)"
      />
    </svg>
  </div>
);

export const Home = () => {
  const [storyOffset, setStoryOffset] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICES[0].name);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState<string>(TIME_SLOTS[0]);
  const [formError, setFormError] = useState("");

  const visibleStories = [0, 1, 2].map(
    (idx) => PATIENT_STORIES[(storyOffset + idx) % PATIENT_STORIES.length]
  );

  const prevStory = () =>
    setStoryOffset((prev) => (prev - 1 + PATIENT_STORIES.length) % PATIENT_STORIES.length);
  const nextStory = () =>
    setStoryOffset((prev) => (prev + 1) % PATIENT_STORIES.length);

  const handleQuickBook = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setFormError("Please enter your full name to book.");
      return;
    }
    setFormError("");
    const lines = [
      `Hello ${SITE.name},`,
      `I would like to book an appointment.`,
      `Name: ${name.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : "",
      `Test / Service: ${service}`,
      date ? `Preferred Date: ${date}` : "",
      `Time Slot: ${slot}`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Seo
        title="Khushboo Pathology | Trusted Diagnostic Lab & Blood Tests"
        description="Accurate, affordable pathology testing — blood tests, thyroid, diabetes, lipid profiles, urine tests, health packages and home sample collection. Book on WhatsApp."
        path="/"
      />

      {/* 1. Editorial Hero */}
      <section className="hero-ed">
        <div className="shell hero-ed__grid">
          <div className="fade-up">
            <span className="hero-ed__eyebrow">Expert Diagnostic Care</span>
            <h1 className="hero-ed__title">
              Accurate Reports, Honest Care
              <em>for a Healthier You</em>
            </h1>
            <p className="hero-ed__lead">
              Khushboo Pathology provides dependable diagnostic testing with
              carefully calibrated analysers, verified reporting, and gentle home
              sample collection — so the right treatment can begin without delay.
            </p>

            <div className="hero-ed__cta">
              <Link to="/book-appointment" className="btn btn--maroon btn--lg">
                <IconCalendar size={18} /> Book Your Appointment <IconArrowRight size={17} />
              </Link>
              <a
                href={waLink("Hello Khushboo Pathology, I would like to enquire about a test.")}
                className="btn btn--cream btn--lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconWhatsApp size={18} style={{ color: "var(--whatsapp)" }} /> WhatsApp Us
              </a>
            </div>

            <ul className="hero-ed__features">
              <li>
                <span className="hero-ed__feat-icon">
                  <IconReport size={18} />
                </span>
                <span>Same-Day<br />Routine Reports</span>
              </li>
              <li>
                <span className="hero-ed__feat-icon">
                  <IconShield size={18} />
                </span>
                <span>Calibrated<br />Precision Lab</span>
              </li>
              <li>
                <span className="hero-ed__feat-icon">
                  <IconCheck size={18} />
                </span>
                <span>Home Sample<br />Collection</span>
              </li>
            </ul>
          </div>

          <div className="hero-ed__media fade-up">
            <img
              src="/images/hero-doctor.jpg"
              alt="Pathologist at Khushboo Pathology diagnostic laboratory"
              width="720"
              height="648"
            />
            <div className="hero-ed__badge">
              <span className="hero-ed__badge-dot" aria-hidden="true" />
              <span>Open 7 Days • Reports on WhatsApp</span>
            </div>
          </div>
        </div>
      </section>

      <WaveToMaroon />

      {/* 2. Featured Services Band */}
      <section className="band-maroon">
        <div className="shell services-band__layout">
          <div>
            <span className="eyebrow">Our Services</span>
            <h2>Complete Diagnostics Under One Roof</h2>
            <p className="lead-soft" style={{ marginBottom: "1.5rem" }}>
              From routine blood counts to specialised hormone and preventive
              health packages — performed with care, reported with clarity.
            </p>
            <Link to="/services" className="btn btn--gold">
              View All 12 Services <IconArrowRight size={16} />
            </Link>
          </div>

          <div className="services-photo-grid">
            {FEATURED_SERVICES.map(({ service: s, img }) => (
              <Link
                key={s.id}
                to={`/services#${s.id}`}
                className="service-photo-card"
              >
                <img
                  src={img}
                  alt={s.name}
                  className="service-photo-card__img"
                  loading="lazy"
                />
                <div className="service-photo-card__icon">
                  <ServiceIcon icon={s.icon} size={22} />
                </div>
                <div className="service-photo-card__body">
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WaveToCream />

      {/* 3. About Lab + Trust Stats + 3-Step Process */}
      <section className="band-cream">
        <div className="shell about-ed__grid">
          <div className="about-ed__portrait">
            <img
              src="/images/about-lab.jpg"
              alt="Senior pathologist reviewing diagnostic samples at Khushboo Pathology"
              loading="lazy"
            />
          </div>

          <div>
            <span className="eyebrow">Behind Every Report</span>
            <h2>Khushboo Pathology</h2>
            <span className="about-ed__pill">
              Calibrated Analysers • Double-Checked Reporting
            </span>
            <p style={{ color: "var(--text-soft)", marginBottom: "0.8rem" }}>
              Small enough to care, equipped enough to be exact. Every report that
              leaves our laboratory is verified against internal quality controls,
              with single-use sterile kits and clear reference ranges.
            </p>

            <div className="about-ed__stats">
              <div>
                <div className="about-ed__stat-num">10k+</div>
                <div className="about-ed__stat-label">Patients Served</div>
              </div>
              <div>
                <div className="about-ed__stat-num">100+</div>
                <div className="about-ed__stat-label">Tests &amp; Panels</div>
              </div>
              <div>
                <div className="about-ed__stat-num">7 Days</div>
                <div className="about-ed__stat-label">Open Every Week</div>
              </div>
            </div>

            <Link to="/about" className="btn btn--maroon">
              Know More About Us <IconArrowRight size={16} />
            </Link>
          </div>

          <div className="process-panel">
            <div className="process-panel__title">Three Easy Steps</div>
            <div className="process-steps">
              <div className="process-step">
                <span className="process-step__num">1</span>
                <div>
                  <strong>Book on WhatsApp</strong>
                  <span>
                    Pick your test, date and slot in under a minute — no app
                    installs needed.
                  </span>
                </div>
              </div>
              <div className="process-step">
                <span className="process-step__num">2</span>
                <div>
                  <strong>Give Your Sample</strong>
                  <span>
                    Visit our lab or choose doorstep home collection with sealed
                    sterile kits.
                  </span>
                </div>
              </div>
              <div className="process-step">
                <span className="process-step__num">3</span>
                <div>
                  <strong>Verified Report</strong>
                  <span>
                    Double-checked reports delivered directly on WhatsApp and in
                    print.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveToMaroon />

      {/* 4. Patient Stories Band */}
      <section className="band-maroon">
        <div className="shell stories-layout">
          <div>
            <span className="eyebrow">Patient Stories</span>
            <h2>What Our Patients Say</h2>
            <p className="lead-soft">
              Trusted by families and local physicians for accurate results and
              respectful care.
            </p>
            <div className="stories-controls">
              <button
                type="button"
                className="circle-btn"
                onClick={prevStory}
                aria-label="Previous patient story"
              >
                <IconArrowLeft size={18} />
              </button>
              <button
                type="button"
                className="circle-btn"
                onClick={nextStory}
                aria-label="Next patient story"
              >
                <IconArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="stories-grid">
            {visibleStories.map((story) => (
              <article key={story.name} className="story-card">
                <div className="story-card__head">
                  <div className="story-card__avatar" aria-hidden="true">
                    {story.initials}
                  </div>
                  <div>
                    <div className="story-card__name">{story.name}</div>
                    <div className="story-card__stars" aria-label="5 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <IconStar key={i} size={14} />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="story-card__quote">“{story.quote}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WaveToCream />

      {/* 5. Bottom Booking & Lab Reception Band */}
      <section className="band-cream" id="quick-book">
        <div className="shell book-ed__grid">
          <div className="book-ed__photo">
            <img
              src="/images/lab-reception.jpg"
              alt="Khushboo Pathology clean and welcoming reception desk"
              loading="lazy"
            />
          </div>

          <div>
            <span className="eyebrow">Book Your Visit</span>
            <h2>Schedule Your Lab Appointment</h2>
            <p style={{ color: "var(--text-soft)", fontSize: "0.95rem" }}>
              Take the first step towards clarity and better health today. Walk
              in, call us, or book a home collection slot on WhatsApp.
            </p>

            <ul className="book-ed__info-list">
              <li>
                <span className="book-ed__info-icon">
                  <IconPhone size={16} />
                </span>
                <div>
                  <strong style={{ display: "block", color: "var(--heading)" }}>
                    Phone &amp; WhatsApp
                  </strong>
                  <a href={`tel:${SITE.phoneDisplay.replace(/\s/g, "")}`}>
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </li>
              <li>
                <span className="book-ed__info-icon">
                  <IconMail size={16} />
                </span>
                <div>
                  <strong style={{ display: "block", color: "var(--heading)" }}>
                    Email
                  </strong>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </div>
              </li>
              <li>
                <span className="book-ed__info-icon">
                  <IconPin size={16} />
                </span>
                <div>
                  <strong style={{ display: "block", color: "var(--heading)" }}>
                    Hours &amp; Location
                  </strong>
                  <span>
                    Mon–Sat: 7:00 AM – 8:00 PM • Sun: 7:30 AM – 1:00 PM
                  </span>
                  <div style={{ fontSize: "0.84rem", marginTop: "0.15rem" }}>
                    {fullAddress()}
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <form className="quick-book-card" onSubmit={handleQuickBook} noValidate>
            <div className="quick-input">
              <span className="quick-input__icon">
                <IconUser size={16} />
              </span>
              <input
                type="text"
                placeholder="Full Name"
                aria-label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="quick-input">
              <span className="quick-input__icon">
                <IconPhone size={16} />
              </span>
              <input
                type="tel"
                placeholder="Phone Number"
                aria-label="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="quick-input">
              <span className="quick-input__icon">
                <IconReport size={16} />
              </span>
              <select
                aria-label="Select Test or Service"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="quick-input">
              <span className="quick-input__icon">
                <IconCalendar size={16} />
              </span>
              <input
                type="date"
                aria-label="Preferred Date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="quick-input">
              <span className="quick-input__icon">
                <IconClock size={16} />
              </span>
              <select
                aria-label="Preferred Time Slot"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
              >
                {TIME_SLOTS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {formError && (
              <p style={{ color: "#b3261e", fontSize: "0.82rem", margin: 0 }}>
                {formError}
              </p>
            )}

            <button type="submit" className="btn btn--maroon btn--block">
              <IconCalendar size={17} /> Book Appointment <IconArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>
    </>
  );
};
