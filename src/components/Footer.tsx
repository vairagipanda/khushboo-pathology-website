import { Link } from "react-router-dom";
import { SITE, fullAddress, waLink } from "../data/site";
import { SERVICES } from "../data/services";

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__grid">
          <div>
            <div className="footer__brand">
              <img src="/logo.png" alt={`${SITE.name} logo`} width="52" height="48" loading="lazy" />
              <div>
                <div className="footer__brand-name">Khushboo Pathology</div>
                <div style={{ fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold-300)" }}>
                  {SITE.tagline}
                </div>
              </div>
            </div>
            <p className="footer__about">
              A neighbourhood diagnostic laboratory committed to accurate reporting, honest
              pricing and care that treats every sample as someone's health, not a number.
            </p>
          </div>

          <div>
            <h2 className="footer__h">Quick Links</h2>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/patient-corner">Patient Corner</Link></li>
              <li><Link to="/book-appointment">Book an Appointment</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer__h">Popular Tests</h2>
            <ul>
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer__h">Reach Us</h2>
            <ul>
              <li>{fullAddress()}</li>
              <li>
                <a href={`tel:${SITE.phoneDisplay.replace(/\s/g, "")}`}>{SITE.phoneDisplay}</a>
              </li>
              <li>
                <a href={waLink("Hello Khushboo Pathology, I have a query.")} target="_blank" rel="noopener noreferrer">
                  WhatsApp us
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              {SITE.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {SITE.name}. All rights reserved.</span>
          <span>Reports are for clinical correlation by a qualified physician.</span>
          <span>
            Designed and Developed by{" "}
            <a href="https://abikrammondal.com" target="_blank" rel="noopener noreferrer">
              Abikram Mondal
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};
