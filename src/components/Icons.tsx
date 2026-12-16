import type { SVGProps } from "react";
import type { Service } from "../data/services";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const base = (size: number | undefined, props: IconProps) => ({
  width: props.width ?? size ?? 24,
  height: props.height ?? size ?? 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const IconCheck = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <circle cx="12" cy="12" r="9.2" opacity="0.35" />
    <path d="M8 12.4l2.7 2.7L16 9.5" />
  </svg>
);

export const IconWhatsApp = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p} fill="currentColor" stroke="none" viewBox="0 0 24 24">
    <path d="M12.04 2c-5.5 0-9.96 4.45-9.96 9.94 0 1.75.46 3.46 1.34 4.97L2 22l5.23-1.37a9.98 9.98 0 0 0 4.8 1.22h.01c5.49 0 9.95-4.45 9.95-9.94A9.9 9.9 0 0 0 12.04 2Zm0 18.16h-.01a8.3 8.3 0 0 1-4.22-1.15l-.3-.18-3.1.81.83-3.02-.2-.31a8.26 8.26 0 0 1-1.27-4.37c0-4.56 3.72-8.27 8.28-8.27a8.23 8.23 0 0 1 8.27 8.28c0 4.56-3.72 8.27-8.28 8.27Zm4.54-6.2c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.16-.29.19-.54.06a6.8 6.8 0 0 1-2-1.23 7.44 7.44 0 0 1-1.38-1.72c-.14-.25-.02-.38.11-.5.11-.12.25-.3.37-.44.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.84-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.43.06-.66.3-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
  </svg>
);

export const IconPhone = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M5 4h4l1.6 4-2.1 1.6a12.6 12.6 0 0 0 5.9 5.9L16 13.4l4 1.6v4a1.9 1.9 0 0 1-2 1.9A16.9 16.9 0 0 1 3.1 6 1.9 1.9 0 0 1 5 4Z" />
  </svg>
);

export const IconMail = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="m4 7.5 8 5.8 8-5.8" />
  </svg>
);

export const IconPin = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M12 21.5s-7-6.3-7-11.2A7 7 0 0 1 19 10.3c0 4.9-7 11.2-7 11.2Z" />
    <circle cx="12" cy="10.2" r="2.6" />
  </svg>
);

export const IconClock = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5.2l3.4 2" />
  </svg>
);

export const IconSun = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.8v2.2M12 19v2.2M21.2 12H19M5 12H2.8M18.4 5.6 16.9 7.1M7.1 16.9l-1.5 1.5M18.4 18.4l-1.5-1.5M7.1 7.1 5.6 5.6" />
  </svg>
);

export const IconMoon = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M20.4 14.2A8.5 8.5 0 0 1 9.8 3.6a8.5 8.5 0 1 0 10.6 10.6Z" />
  </svg>
);

export const IconMenu = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IconX = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const IconCalendar = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
    <path d="M3.5 9.5h17M8 2.8V6M16 2.8V6" />
  </svg>
);

export const IconReport = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M6 3.5h8.5L19 8v12.5H6Z" />
    <path d="M14 3.5V8.5H19M9 13h6M9 16.5h6" />
  </svg>
);

export const IconShield = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M12 2.8 19.5 6v5.4c0 4.7-3.2 8.3-7.5 9.8-4.3-1.5-7.5-5.1-7.5-9.8V6Z" />
    <path d="m8.8 11.8 2.3 2.3 4.1-4.4" />
  </svg>
);

export const IconArrowRight = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconArrowLeft = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const IconStar = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p} fill="currentColor" stroke="none">
    <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5Z" />
  </svg>
);

export const IconUser = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
  </svg>
);

/* ------- Service icons ------- */

const Blood = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M12 2.8S5.8 9.9 5.8 14.2a6.2 6.2 0 0 0 12.4 0C18.2 9.9 12 2.8 12 2.8Z" />
    <path d="M9.2 14.5a2.9 2.9 0 0 0 2.6 2.9" />
  </svg>
);

const Sugar = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <rect x="8.2" y="2.8" width="7.6" height="4" rx="1.2" />
    <path d="M10 6.8v2.3l-3 3.2v6.9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-6.9l-3-3.2V6.8" />
    <path d="M7 16.4h10" />
  </svg>
);

const Thyroid = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M12 4.5v4M12 8.5c-2.8 0-4.8 1.9-4.8 4.6 0 3 1.9 6.4 4.8 6.4s4.8-3.4 4.8-6.4c0-2.7-2-4.6-4.8-4.6Z" />
    <path d="M9.5 4.5h5" />
  </svg>
);

const Heart = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M12 20.3S4 15 4 9.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.6c0 5.4-8 10.7-8 10.7Z" />
    <path d="M6.5 12h3l1.3-2.4 2 4.2 1.2-1.8h3.5" />
  </svg>
);

const Liver = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M4 9.5C4 6.5 6.5 5 9.5 5h8A2.5 2.5 0 0 1 20 7.5c0 5.5-4.5 11.5-9.5 11.5C6.5 19 4 13.5 4 9.5Z" />
    <path d="M8.5 9.2c1.4 2.6 3.9 4.3 7 4.6" />
  </svg>
);

const Kidney = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M9.4 3.5A5.5 5.5 0 0 0 4 9.1v5.8a5.5 5.5 0 0 0 5.4 5.6c1.7 0 2.6-1 2.6-2.3 0-1.6-1.7-1.9-1.7-4.2v-4c0-2.3 1.7-2.6 1.7-4.2 0-1.3-.9-2.3-2.6-2.3Z" />
    <path d="M14.6 3.5A5.5 5.5 0 0 1 20 9.1v5.8a5.5 5.5 0 0 1-5.4 5.6c-1.1 0-1.9-.4-2.3-1" opacity="0.55" />
  </svg>
);

const Urine = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M9 2.8h6M10 2.8v4.4l-3.4 8.2a4.8 4.8 0 0 0 4.4 6.7h2a4.8 4.8 0 0 0 4.4-6.7L14 7.2V2.8" transform="translate(-1.7 0)" />
    <path d="M7.2 15.5h9.6" transform="translate(-0.7 0)" />
  </svg>
);

const Vitamin = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <rect x="3.5" y="10.5" width="10" height="10" rx="5" transform="rotate(-45 8.5 15.5)" />
    <path d="m8.3 12.5 3.2 3.2" />
    <circle cx="16.5" cy="7" r="4.2" opacity="0.55" />
  </svg>
);

const Fever = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M10.5 14.6V4.8a1.9 1.9 0 1 1 3.8 0v9.8a4 4 0 1 1-3.8 0Z" />
    <path d="M12.4 8.5v8.3" />
  </svg>
);

const Hormone = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <circle cx="9" cy="9" r="5.2" />
    <path d="m12.8 12.8 4.4 4.4M15 20.4l4.4-4.4" opacity="0.9" />
    <path d="M6.8 9A2.2 2.2 0 0 1 9 6.8" opacity="0.6" />
  </svg>
);

const Package = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="M12 3 20 7v10l-8 4-8-4V7Z" />
    <path d="M4 7l8 4 8-4M12 11v9" />
  </svg>
);

const Home = ({ size, ...p }: IconProps) => (
  <svg {...base(size, p)} {...p}>
    <path d="m3.5 11 8.5-7 8.5 7M6 9.5V20h12V9.5" />
    <path d="M12 12.2v4.4M9.8 14.4h4.4" />
  </svg>
);

export const ServiceIcon = ({ icon, size = 28 }: { icon: Service["icon"]; size?: number }) => {
  const map = {
    blood: Blood,
    sugar: Sugar,
    thyroid: Thyroid,
    heart: Heart,
    liver: Liver,
    kidney: Kidney,
    urine: Urine,
    vitamin: Vitamin,
    fever: Fever,
    hormone: Hormone,
    package: Package,
    home: Home,
  };
  const C = map[icon];
  return <C size={size} />;
};
