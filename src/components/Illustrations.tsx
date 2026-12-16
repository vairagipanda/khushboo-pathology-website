/**
 * Original brand illustrations — hand-drawn SVG scenes in the
 * Khushboo Pathology palette (maroon / antique gold / cream).
 * No stock imagery is used anywhere on the site.
 */

const gold = "#d9b05a";
const goldDeep = "#b8862b";
const goldLight = "#e9c982";
const cream = "#f6efe0";

/** Laboratory still-life for the home hero (sits on maroon). */
export const HeroArt = () => (
  <svg
    viewBox="0 0 460 400"
    role="img"
    aria-label="Illustration of a pathology laboratory: microscope, test tubes and a DNA strand"
  >
    <defs>
      <linearGradient id="hGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={goldLight} />
        <stop offset="0.5" stopColor={gold} />
        <stop offset="1" stopColor={goldDeep} />
      </linearGradient>
      <linearGradient id="hTube" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={cream} stopOpacity="0.25" />
        <stop offset="1" stopColor={cream} stopOpacity="0.08" />
      </linearGradient>
    </defs>

    {/* soft halo */}
    <circle cx="230" cy="196" r="172" fill={cream} opacity="0.05" />
    <circle cx="230" cy="196" r="128" fill={cream} opacity="0.05" />

    {/* bench */}
    <rect x="38" y="316" width="384" height="10" rx="5" fill="url(#hGold)" opacity="0.85" />
    <rect x="58" y="330" width="344" height="5" rx="2.5" fill={cream} opacity="0.15" />

    {/* microscope */}
    <g transform="translate(96 118)">
      <rect x="10" y="176" width="132" height="14" rx="7" fill="url(#hGold)" />
      <path d="M46 176c-4-26 6-40 24-48l40-18" stroke="url(#hGold)" strokeWidth="13" strokeLinecap="round" fill="none" />
      <rect x="84" y="14" width="30" height="86" rx="10" transform="rotate(24 99 57)" fill="url(#hGold)" />
      <rect x="102" y="-6" width="18" height="34" rx="7" transform="rotate(24 111 11)" fill={goldLight} />
      <rect x="58" y="96" width="46" height="12" rx="6" transform="rotate(24 81 102)" fill={goldDeep} />
      <circle cx="70" cy="132" r="11" fill={cream} opacity="0.9" />
      <rect x="40" y="150" width="60" height="9" rx="4.5" fill={goldDeep} />
    </g>

    {/* test-tube rack */}
    <g transform="translate(268 178)">
      <rect x="0" y="104" width="132" height="12" rx="6" fill="url(#hGold)" />
      <rect x="6" y="52" width="120" height="10" rx="5" fill={goldDeep} opacity="0.9" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${18 + i * 38} 0)`}>
          <rect x="0" y="20" width="22" height="92" rx="11" fill="url(#hTube)" stroke={cream} strokeOpacity="0.55" strokeWidth="2.5" />
          <path
            d={`M2.5 ${60 - i * 10} h17 v40 a8.5 8.5 0 0 1 -17 0 Z`}
            fill={i === 1 ? "#a83240" : gold}
            opacity={i === 1 ? 0.95 : 0.85}
          />
          <rect x="-2" y="12" width="26" height="9" rx="4.5" fill={goldLight} />
        </g>
      ))}
    </g>

    {/* DNA strand */}
    <g transform="translate(52 44)" stroke={cream} strokeWidth="5" strokeLinecap="round" opacity="0.85">
      <path d="M14 0c30 22 -30 42 0 64c30 22 -30 42 0 64" fill="none" />
      <path d="M58 0c-30 22 30 42 0 64c-30 22 30 42 0 64" fill="none" />
      <path d="M20 14h32M16 46h40M20 78h32M16 110h40" strokeWidth="4" opacity="0.8" />
    </g>

    {/* flask */}
    <g transform="translate(206 220)">
      <path d="M24 0 h20 v34 l22 46 a12 12 0 0 1 -11 17 H13 a12 12 0 0 1 -11 -17 L24 34 Z" fill="url(#hTube)" stroke={cream} strokeOpacity="0.6" strokeWidth="2.5" />
      <path d="M13 62 h42 l9 19 a7 7 0 0 1 -6.5 10 H10.5 a7 7 0 0 1 -6.5 -10 Z" fill={gold} opacity="0.9" />
      <rect x="18" y="-7" width="32" height="9" rx="4.5" fill={goldLight} />
      <circle cx="30" cy="52" r="3.4" fill={cream} opacity="0.8" />
      <circle cx="42" cy="42" r="2.6" fill={cream} opacity="0.6" />
    </g>

    {/* pulse line */}
    <path
      d="M60 372 h96 l12 -20 16 34 12 -22 8 8 h60 l12 -20 16 34 12 -22 8 8 h88"
      stroke={gold}
      strokeWidth="3.5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.9"
    />
    <circle cx="60" cy="372" r="4.5" fill={goldLight} />
    <circle cx="400" cy="372" r="4.5" fill={goldLight} />
  </svg>
);

/** Report + care scene for About page (sits on page background). */
export const AboutArt = () => (
  <svg
    viewBox="0 0 440 380"
    role="img"
    aria-label="Illustration of a verified pathology report with test tubes and a caring hand"
  >
    <defs>
      <linearGradient id="aGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={goldLight} />
        <stop offset="1" stopColor={goldDeep} />
      </linearGradient>
    </defs>

    <circle cx="220" cy="190" r="165" fill="var(--accent-soft)" />
    <circle cx="220" cy="190" r="120" fill="var(--gold-soft)" />

    {/* report sheet */}
    <g transform="translate(120 62)">
      <rect x="0" y="0" width="200" height="256" rx="16" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="2" />
      <rect x="22" y="26" width="76" height="12" rx="6" fill="var(--accent)" opacity="0.85" />
      <rect x="22" y="48" width="120" height="8" rx="4" fill="var(--text-faint)" opacity="0.5" />
      {[86, 110, 134, 158].map((y, i) => (
        <g key={y}>
          <rect x="22" y={y} width="96" height="8" rx="4" fill="var(--text-faint)" opacity="0.4" />
          <rect x="132" y={y - 4} width="46" height="16" rx="8" fill={i === 2 ? "var(--accent)" : "url(#aGold)"} opacity={i === 2 ? 0.8 : 0.9} />
        </g>
      ))}
      <path d="M28 210 h60 l9 -14 12 26 9 -16 6 6 h40" stroke="var(--accent)" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* verified seal */}
    <g transform="translate(268 226)">
      <circle cx="42" cy="42" r="42" fill="url(#aGold)" />
      <circle cx="42" cy="42" r="33" fill="none" stroke="#5e171f" strokeOpacity="0.35" strokeWidth="2.5" strokeDasharray="4 6" />
      <path d="m27 43 10 10 20 -21" stroke="#40080f" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* tubes */}
    <g transform="translate(56 208)">
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${i * 34} ${i * -18})`}>
          <rect x="0" y="0" width="24" height="96" rx="12" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="2" />
          <path d="M3 44 h18 v38 a9 9 0 0 1 -18 0 Z" fill={i === 0 ? "#a83240" : "url(#aGold)"} opacity="0.9" />
          <rect x="-3" y="-8" width="30" height="10" rx="5" fill="url(#aGold)" />
        </g>
      ))}
    </g>

    {/* leaf sprigs */}
    <g stroke="url(#aGold)" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.9">
      <path d="M84 96 q10 -34 44 -44" />
      <path d="M96 84 q2 -12 -6 -22M104 74 q12 -4 20 4" transform="translate(-6 2)" />
      <path d="M356 120 q-8 -30 -38 -40" />
    </g>
  </svg>
);

/** Compact home-collection vignette used on the booking page. */
export const HomeVisitArt = () => (
  <svg viewBox="0 0 300 210" role="img" aria-label="Illustration of home sample collection">
    <defs>
      <linearGradient id="vGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={goldLight} />
        <stop offset="1" stopColor={goldDeep} />
      </linearGradient>
    </defs>
    <circle cx="150" cy="105" r="95" fill="var(--accent-soft)" />
    {/* house */}
    <g transform="translate(64 44)">
      <path d="M0 62 86 -4l86 66" stroke="url(#vGold)" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 58v70h132V58" stroke="var(--accent)" strokeWidth="7" fill="none" strokeLinecap="round" />
      {/* medical case */}
      <g transform="translate(52 66)">
        <rect x="0" y="10" width="68" height="46" rx="10" fill="var(--accent)" />
        <rect x="22" y="0" width="24" height="14" rx="6" fill="none" stroke="var(--accent)" strokeWidth="6" />
        <rect x="27" y="24" width="14" height="4.6" rx="2.3" fill={cream} />
        <rect x="31.7" y="19.4" width="4.6" height="14" rx="2.3" fill={cream} />
      </g>
    </g>
  </svg>
);
