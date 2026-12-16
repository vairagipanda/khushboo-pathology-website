import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { AboutArt } from "../components/Illustrations";
import { IconCheck } from "../components/Icons";

export const About = () => (
  <>
    <Seo
      title="About Us | Khushboo Pathology"
      description="Learn about Khushboo Pathology — our commitment to accurate diagnostics, quality-controlled processes, experienced technicians and patient-first care."
      path="/about"
    />

    <section className="page-hero">
      <div className="shell">
        <span className="eyebrow">About Us</span>
        <h1>Behind every report is a promise of accuracy</h1>
        <p>
          Khushboo Pathology was founded on a simple belief — that dependable
          diagnostics should be within everyone's reach, close to home.
        </p>
      </div>
    </section>

    <section className="section">
      <div className="shell about-split">
        <div>
          <span className="eyebrow">Who we are</span>
          <h2>A laboratory your family can rely on</h2>
          <p>
            We are a community pathology laboratory serving patients, families and
            referring physicians with a complete range of diagnostic tests. Our work
            begins long before your sample arrives — in the daily calibration of our
            analysers, the training of our technicians and the strict protocols that
            govern how every sample is collected, transported and processed.
          </p>
          <p>
            Every report that leaves our lab is reviewed before release. When a
            value looks unusual, we re-run it. When a result needs urgent attention,
            we call you. That is the standard we hold ourselves to, every day.
          </p>
          <ul className="checklist">
            <li>
              <IconCheck size={20} style={{ color: "var(--gold)" }} />
              <span><strong>Verified reporting</strong> — every report is double-checked before it reaches you.</span>
            </li>
            <li>
              <IconCheck size={20} style={{ color: "var(--gold)" }} />
              <span><strong>Hygienic collection</strong> — single-use, sealed sterile kits for every patient, every time.</span>
            </li>
            <li>
              <IconCheck size={20} style={{ color: "var(--gold)" }} />
              <span><strong>Honest pricing</strong> — transparent rates with no hidden charges or unnecessary add-ons.</span>
            </li>
            <li>
              <IconCheck size={20} style={{ color: "var(--gold)" }} />
              <span><strong>Respect for your time</strong> — fixed appointment slots and punctual home visits.</span>
            </li>
          </ul>
        </div>
        <div className="about-split__art">
          <AboutArt />
        </div>
      </div>
    </section>

    <section className="section section--tint">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">Our values</span>
          <h2>What we stand for</h2>
        </div>
        <div className="grid grid--3">
          <div className="card">
            <h3>Accuracy first</h3>
            <p>
              A diagnosis is only as good as the data behind it. We invest in equipment
              maintenance, quality controls and repeat verification so your physician
              can trust every number.
            </p>
          </div>
          <div className="card">
            <h3>Care with dignity</h3>
            <p>
              Illness is stressful enough. Our staff are trained to be gentle with
              children and the elderly, discreet with sensitive tests and patient with
              every question you ask.
            </p>
          </div>
          <div className="card">
            <h3>Community commitment</h3>
            <p>
              We are part of the neighbourhood we serve. Fair pricing, honest advice
              and early-morning fasting slots exist because our patients asked — and we
              listened.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="shell">
        <div className="cta-band">
          <div>
            <h2>Have questions about a test?</h2>
            <p>
              Our team is happy to explain preparation steps, fasting requirements and
              report timelines before you book.
            </p>
          </div>
          <Link to="/contact" className="btn btn--gold btn--lg">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  </>
);
