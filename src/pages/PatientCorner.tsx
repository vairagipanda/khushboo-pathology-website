import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { SITE, waLink } from "../data/site";
import { IconCalendar, IconCheck, IconWhatsApp } from "../components/Icons";

const FAQS = [
  {
    q: "How many hours of fasting are needed for a blood sugar or lipid test?",
    a: "For fasting blood sugar, 8–10 hours of overnight fasting is ideal. For a lipid profile, 9–12 hours is recommended. You may drink plain water during the fast — avoid tea, coffee, juice and chewing gum.",
  },
  {
    q: "Can I take my regular medicines before giving a blood sample?",
    a: "In most cases yes, routine medicines can be taken with plain water. However, for thyroid tests take your thyroid tablet after the sample is drawn, and always follow your doctor's specific advice for diabetes medicines during fasting.",
  },
  {
    q: "When will I receive my test reports?",
    a: "Most routine reports (CBC, sugar, urine, lipid, LFT, KFT) are delivered the same day on WhatsApp. Special tests processed at our partner laboratory may take 24–72 hours. Printed copies are always available at our lab.",
  },
  {
    q: "Is there an extra charge for home sample collection?",
    a: "Home collection is free on bookings above ₹499. For smaller bookings a nominal visit charge applies — message us on WhatsApp and we will confirm the exact amount before you book.",
  },
  {
    q: "How should I prepare for a urine test?",
    a: "The first urine of the morning gives the most accurate result for routine examination. Collect a mid-stream sample in the sterile container we provide, and bring it to the lab within 1–2 hours of collection.",
  },
  {
    q: "Are your reports accepted by all doctors and hospitals?",
    a: "Yes. Our reports follow standard clinical formats with reference ranges and units that physicians expect, and every report is verified before release. Special investigations are processed with our accredited partner laboratory.",
  },
  {
    q: "Can children and elderly patients be tested at home?",
    a: "Absolutely. Our phlebotomists are trained to handle children and senior citizens gently. Choose “Home sample collection” while booking and mention the patient's age in the notes.",
  },
  {
    q: "How do I reschedule or cancel my appointment?",
    a: "Simply send us a WhatsApp message on +91 81009 04807 with your name and booked slot, and we will move your appointment to a time that suits you — no charges for rescheduling.",
  },
];

const faqSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const PatientCorner = () => (
  <>
    <Seo
      title="Patient Corner — Test Preparation & FAQs | Khushboo Pathology"
      description="Patient guide: fasting rules, test preparation tips, report delivery timelines and answers to common questions about blood tests and home sample collection."
      path="/patient-corner"
    />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />

    <section className="page-hero">
      <div className="shell">
        <span className="eyebrow">Patient Corner</span>
        <h1>Everything to know before your test</h1>
        <p>
          Simple preparation guides, report timelines and honest answers — so you
          arrive prepared and your results come out right the first time.
        </p>
      </div>
    </section>

    {/* Preparation guides */}
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">Test preparation</span>
          <h2>How to prepare for common tests</h2>
          <p>
            Correct preparation is half the accuracy. Follow these simple rules, and
            message us on WhatsApp if you are ever unsure.
          </p>
        </div>
        <div className="grid grid--2">
          <div className="card">
            <h3>Fasting tests (sugar, lipid profile)</h3>
            <ul className="checklist">
              <li><IconCheck size={20} style={{ color: "var(--gold)" }} /><span>Fast for 8–12 hours overnight; plain water is allowed.</span></li>
              <li><IconCheck size={20} style={{ color: "var(--gold)" }} /><span>Avoid tea, coffee, smoking and chewing gum in the morning.</span></li>
              <li><IconCheck size={20} style={{ color: "var(--gold)" }} /><span>Book a 7–10 AM slot so your fast stays comfortable.</span></li>
            </ul>
          </div>
          <div className="card">
            <h3>Thyroid &amp; hormone tests</h3>
            <ul className="checklist">
              <li><IconCheck size={20} style={{ color: "var(--gold)" }} /><span>Give the sample before taking your morning thyroid tablet.</span></li>
              <li><IconCheck size={20} style={{ color: "var(--gold)" }} /><span>Morning samples give the most consistent hormone values.</span></li>
              <li><IconCheck size={20} style={{ color: "var(--gold)" }} /><span>Inform us of any hormone medicines or supplements you take.</span></li>
            </ul>
          </div>
          <div className="card">
            <h3>Urine &amp; stool tests</h3>
            <ul className="checklist">
              <li><IconCheck size={20} style={{ color: "var(--gold)" }} /><span>First morning urine is best for routine examination.</span></li>
              <li><IconCheck size={20} style={{ color: "var(--gold)" }} /><span>Use the sterile container we provide; collect mid-stream.</span></li>
              <li><IconCheck size={20} style={{ color: "var(--gold)" }} /><span>Deliver the sample to the lab within 1–2 hours.</span></li>
            </ul>
          </div>
          <div className="card">
            <h3>General advice for every visit</h3>
            <ul className="checklist">
              <li><IconCheck size={20} style={{ color: "var(--gold)" }} /><span>Carry your doctor's prescription and any previous reports.</span></li>
              <li><IconCheck size={20} style={{ color: "var(--gold)" }} /><span>Stay hydrated — it makes sample collection easier.</span></li>
              <li><IconCheck size={20} style={{ color: "var(--gold)" }} /><span>Tell our staff about any medicines you have already taken.</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    {/* Reports */}
    <section className="section section--tint">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">Your reports</span>
          <h2>When and how you get your results</h2>
        </div>
        <div className="grid grid--3">
          <div className="card">
            <h3>Same-day routine reports</h3>
            <p>
              CBC, blood sugar, urine routine, lipid, LFT and KFT reports are usually
              ready the same evening — often within a few hours.
            </p>
          </div>
          <div className="card">
            <h3>Delivered on WhatsApp</h3>
            <p>
              Your report reaches you as a PDF on WhatsApp the moment it is verified.
              Printed copies are always available at our lab.
            </p>
          </div>
          <div className="card">
            <h3>Special investigations</h3>
            <p>
              Tests processed with our accredited partner laboratory take 24–72 hours.
              We tell you the expected time when you book.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* FAQs */}
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">FAQs</span>
          <h2>Frequently asked questions</h2>
        </div>
        <div className="faq-list">
          {FAQS.map((f) => (
            <details key={f.q} className="faq">
              <summary>
                <h3>{f.q}</h3>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <p style={{ marginTop: "1.6rem", color: "var(--text-soft)" }}>
          Still have a question?{" "}
          <a href={waLink(`Hello ${SITE.name}, I have a question about a test.`)} target="_blank" rel="noopener noreferrer">
            Ask us on WhatsApp
          </a>{" "}
          — we reply during working hours.
        </p>
      </div>
    </section>

    <section className="section section--tint">
      <div className="shell">
        <div className="cta-band">
          <div>
            <h2>Prepared and ready?</h2>
            <p>Book your slot now — early-morning fasting slots fill up first.</p>
          </div>
          <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
            <Link to="/book-appointment" className="btn btn--gold btn--lg">
              <IconCalendar size={19} /> Book an Appointment
            </Link>
            <a
              href={waLink(`Hello ${SITE.name}, I would like to book a test.`)}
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
