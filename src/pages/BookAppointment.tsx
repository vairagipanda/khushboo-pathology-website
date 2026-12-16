import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Seo } from "../components/Seo";
import { HomeVisitArt } from "../components/Illustrations";
import { SERVICES, TIME_SLOTS, SLOT_START_HOUR } from "../data/services";
import { SITE, waLink } from "../data/site";
import { IconWhatsApp } from "../components/Icons";

type VisitType = "Visit the lab" | "Home sample collection";

const todayISO = () => {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
};

const maxISO = () => {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
};

const prettyDate = (iso: string) => {
  if (!iso) return "";
  const [y, m, day] = iso.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const BookAppointment = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [visitType, setVisitType] = useState<VisitType>("Visit the lab");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [notes, setNotes] = useState("");
  const [touched, setTouched] = useState(false);

  const isToday = date === todayISO();
  const nowHour = new Date().getHours();

  const slotDisabled = (s: (typeof TIME_SLOTS)[number]) =>
    isToday && SLOT_START_HOUR[s] <= nowHour;

  const message = useMemo(() => {
    const lines = [
      `Hello ${SITE.name},`,
      `I would like to book an appointment.`,
      ``,
      `Name: ${name || "—"}`,
      phone ? `Phone: ${phone}` : "",
      `Test / Service: ${service || "—"}`,
      `Type: ${visitType}`,
      `Date: ${date ? prettyDate(date) : "—"}`,
      `Time slot: ${slot || "—"}`,
      notes ? `Notes: ${notes}` : "",
      ``,
      `Please confirm my booking. Thank you.`,
    ].filter((l) => l !== "");
    return lines.join("\n");
  }, [name, phone, service, visitType, date, slot, notes]);

  const valid = name.trim().length >= 2 && service !== "" && date !== "" && slot !== "";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Seo
        title="Book an Appointment | Khushboo Pathology"
        description="Book your blood test or home sample collection in under a minute. Choose a date and time slot — your booking reaches us instantly on WhatsApp."
        path="/book-appointment"
      />

      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">Book an Appointment</span>
          <h1>Reserve your slot in under a minute</h1>
          <p>
            Fill in the details below and tap “Book on WhatsApp” — your request opens
            in WhatsApp addressed to us, and we confirm your slot right away.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell booking-layout">
          <form className="booking-card" onSubmit={submit} noValidate>
            <h2 style={{ fontSize: "1.35rem", marginBottom: "1.3rem" }}>Appointment details</h2>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="bk-name">Full name</label>
                <input
                  id="bk-name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Rakesh Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                {touched && name.trim().length < 2 && (
                  <span className="hint" style={{ color: "#c0392b" }}>Please enter the patient's name.</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="bk-phone">Phone number <span>(optional)</span></label>
                <input
                  id="bk-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="field field--full">
                <label htmlFor="bk-service">Test / service</label>
                <select
                  id="bk-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  required
                >
                  <option value="" disabled>Select a test or package…</option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.name}>{s.name}</option>
                  ))}
                  <option value="Other / not sure — please guide me">
                    Other / not sure — please guide me
                  </option>
                </select>
                {touched && !service && (
                  <span className="hint" style={{ color: "#c0392b" }}>Please choose a test or package.</span>
                )}
              </div>

              <div className="field field--full">
                <label>Where should we do the collection?</label>
                <div className="segmented" role="radiogroup" aria-label="Visit type">
                  {(["Visit the lab", "Home sample collection"] as VisitType[]).map((v) => (
                    <button
                      key={v}
                      type="button"
                      role="radio"
                      aria-checked={visitType === v}
                      className={`segment${visitType === v ? " is-selected" : ""}`}
                      onClick={() => setVisitType(v)}
                    >
                      <strong>{v}</strong>
                      <span>
                        {v === "Visit the lab"
                          ? "Come to our lab at your chosen slot"
                          : "Our phlebotomist visits your home"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <label htmlFor="bk-date">Preferred date</label>
                <input
                  id="bk-date"
                  type="date"
                  min={todayISO()}
                  max={maxISO()}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setSlot("");
                  }}
                  required
                />
                {touched && !date && (
                  <span className="hint" style={{ color: "#c0392b" }}>Please pick a date.</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="bk-notes">Notes <span>(optional)</span></label>
                <input
                  id="bk-notes"
                  type="text"
                  placeholder="e.g. fasting since 10 pm, doctor's prescription"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="field field--full">
                <label id="bk-slot-label">Preferred time slot</label>
                <div className="slot-grid" role="radiogroup" aria-labelledby="bk-slot-label">
                  {TIME_SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      role="radio"
                      aria-checked={slot === s}
                      className={`slot${slot === s ? " is-selected" : ""}`}
                      disabled={slotDisabled(s)}
                      onClick={() => setSlot(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <span className="hint">
                  Fasting tests (sugar, lipid) are best done in the 7–10 AM slots.
                  {isToday && " Slots already past today are disabled."}
                </span>
                {touched && !slot && (
                  <span className="hint" style={{ color: "#c0392b" }}>Please choose a time slot.</span>
                )}
              </div>

              <div className="field field--full">
                <button type="submit" className="btn btn--whatsapp btn--lg btn--block">
                  <IconWhatsApp size={20} /> Book on WhatsApp
                </button>
                <span className="hint" style={{ textAlign: "center" }}>
                  Opens WhatsApp with your booking details pre-filled — nothing is sent
                  until you press send. We reply with a confirmation.
                </span>
              </div>
            </div>
          </form>

          <aside className="booking-aside">
            <div className="card" style={{ textAlign: "center" }}>
              <HomeVisitArt />
              <h3 style={{ marginTop: "0.8rem" }}>Home collection available</h3>
              <p>
                Choose “Home sample collection” and our trained phlebotomist will
                arrive at your doorstep in your selected slot with sealed sterile kits.
              </p>
            </div>
            <div className="wa-preview" aria-label="Preview of the WhatsApp message">
              <strong>Message preview</strong>
              {"\n"}
              {message}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};
