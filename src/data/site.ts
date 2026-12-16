// ---------------------------------------------------------------
// Central place for centre details. Edit these once — the whole
// site (header, footer, contact page, booking, schema) updates.
// ---------------------------------------------------------------

export const SITE = {
  name: "Khushboo Pathology",
  tagline: "Diagnostics you can trust",
  phoneDisplay: "+91 81009 04807",
  /** Digits only, with country code — used for wa.me links */
  whatsappNumber: "918100904807",
  email: "khushboopathology@gmail.com", // TODO: replace with your real email
  address: {
    line1: "[Street address — e.g. 12, M.G. Road]", // TODO: replace
    line2: "[Area / Landmark]", // TODO: replace
    city: "[City]", // TODO: replace
    state: "[State]", // TODO: replace
    pincode: "[PIN]", // TODO: replace
  },
  hours: [
    { days: "Monday – Saturday", time: "7:00 AM – 8:00 PM" },
    { days: "Sunday", time: "7:30 AM – 1:00 PM" },
  ],
  /** Update after you pick your Netlify site name / custom domain */
  siteUrl: "https://khushboo-pathology.netlify.app",
} as const;

export const fullAddress = () =>
  [
    SITE.address.line1,
    SITE.address.line2,
    `${SITE.address.city}, ${SITE.address.state} ${SITE.address.pincode}`,
  ].join(", ");

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
