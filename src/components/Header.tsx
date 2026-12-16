import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SITE } from "../data/site";
import { IconArrowRight, IconCalendar, IconMenu, IconX } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/patient-corner", label: "Patient Corner" },
  { to: "/contact", label: "Contact" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `nav__link${isActive ? " is-active" : ""}`;

  return (
    <header className="header">
      <div className="shell header__inner">
        <Link to="/" className="brand">
          <img src="/icon-192.png" alt="" className="brand__mark" width="42" height="42" />
          <span>
            <span className="brand__name">Khushboo Pathology</span>
            <span className="brand__tag">{SITE.tagline}</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Primary">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={linkClass} end={n.to === "/"}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="header__actions">
          <ThemeToggle />
          <Link to="/book-appointment" className="btn btn--maroon header__book">
            <IconCalendar size={16} /> Book Appointment <IconArrowRight size={15} />
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <IconX size={20} /> : <IconMenu size={20} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        className={`shell mobile-nav${open ? " is-open" : ""}`}
        aria-label="Mobile"
      >
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} className={linkClass} end={n.to === "/"}>
            {n.label}
          </NavLink>
        ))}
        <Link to="/book-appointment" className="btn btn--maroon btn--block">
          <IconCalendar size={17} /> Book Appointment <IconArrowRight size={15} />
        </Link>
      </nav>
    </header>
  );
};
