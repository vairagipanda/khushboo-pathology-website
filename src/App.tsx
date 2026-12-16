import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { OfferTicker } from "./components/OfferTicker";
import { Footer } from "./components/Footer";
import { IconWhatsApp } from "./components/Icons";
import { waLink } from "./data/site";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Services } from "./pages/Services";
import { Contact } from "./pages/Contact";
import { BookAppointment } from "./pages/BookAppointment";
import { PatientCorner } from "./pages/PatientCorner";
import { NotFound } from "./pages/NotFound";

const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
};

const App = () => (
  <BrowserRouter>
    <ScrollManager />
    <a href="#main" className="skip-link">
      Skip to content
    </a>
    <OfferTicker />
    <Header />
    <main id="main">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/patient-corner" element={<PatientCorner />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
    <a
      href={waLink("Hello Khushboo Pathology, I would like to book a test.")}
      className="wa-fab"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
    >
      <IconWhatsApp size={28} />
    </a>
  </BrowserRouter>
);

export default App;
