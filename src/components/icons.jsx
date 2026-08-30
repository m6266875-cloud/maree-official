// Minimal, elegant inline icon set (stroke-based, 24×24).

const Svg = ({ children, className = "w-5 h-5", filled = false, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke={filled ? "none" : "currentColor"}
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

export const SearchIcon = (p) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20.5 20.5-3.6-3.6" />
  </Svg>
);

export const HeartIcon = ({ filled, ...p }) => (
  <Svg filled={filled} {...p}>
    <path d="M12 20.6S4.4 15.7 2.7 11.4C1.4 8.2 3.4 4.9 6.6 4.9c2 0 3.4 1.1 4.4 2.6 1-1.5 2.4-2.6 4.4-2.6 3.2 0 5.2 3.3 3.9 6.5-1.7 4.3-9.3 9.2-9.3 9.2Z" />
  </Svg>
);

export const BagIcon = (p) => (
  <Svg {...p}>
    <path d="M5.5 8h13l1 12.2H4.5L5.5 8Z" />
    <path d="M9 10V6.8a3 3 0 0 1 6 0V10" />
  </Svg>
);

export const MenuIcon = (p) => (
  <Svg {...p}>
    <path d="M4 7.5h16M4 12h16M4 16.5h10" />
  </Svg>
);

export const CloseIcon = (p) => (
  <Svg {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Svg>
);

export const StarIcon = ({ filled = true, ...p }) => (
  <Svg filled={filled} {...p}>
    <path d="M12 3.4l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.6l5.9-.8L12 3.4Z" />
  </Svg>
);

export const PlusIcon = (p) => (
  <Svg {...p}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);

export const MinusIcon = (p) => (
  <Svg {...p}>
    <path d="M5 12h14" />
  </Svg>
);

export const TrashIcon = (p) => (
  <Svg {...p}>
    <path d="M4 7h16M9.5 7V5h5v2M6.5 7l1 13h9l1-13M10 11v5M14 11v5" />
  </Svg>
);

export const ArrowRightIcon = (p) => (
  <Svg {...p}>
    <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
  </Svg>
);

export const ChevronDownIcon = (p) => (
  <Svg {...p}>
    <path d="m6 9.5 6 6 6-6" />
  </Svg>
);

export const EyeIcon = (p) => (
  <Svg {...p}>
    <path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.8" />
  </Svg>
);

export const CheckIcon = (p) => (
  <Svg {...p}>
    <path d="m4.5 12.5 5 5 10-11" />
  </Svg>
);

export const TruckIcon = (p) => (
  <Svg {...p}>
    <path d="M2.5 6.5h11v10h-11zM13.5 10h4l2.8 3.2v3.3h-6.8" />
    <circle cx="6.8" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </Svg>
);

export const CashIcon = (p) => (
  <Svg {...p}>
    <rect x="2.5" y="6.5" width="19" height="11" rx="2" />
    <circle cx="12" cy="12" r="2.6" />
    <path d="M6 9.8v.01M18 14.2v.01" />
  </Svg>
);

export const RefreshIcon = (p) => (
  <Svg {...p}>
    <path d="M20 12a8 8 0 1 1-2.3-5.6M20 3.5V8h-4.5" />
  </Svg>
);

export const LeafIcon = (p) => (
  <Svg {...p}>
    <path d="M19.5 4.5c-8 .5-13 4.5-13.4 10.6-.1 1.7.2 3 .9 4.4 6 1.5 12.2-2.5 12.5-15Z" />
    <path d="M6.5 19.5C9 13 13.5 9.5 17 8" />
  </Svg>
);

export const RulerIcon = (p) => (
  <Svg {...p}>
    <rect x="2.8" y="9" width="18.4" height="6.5" rx="1.5" transform="rotate(-20 12 12)" />
    <path d="m8.2 12.6 1-1.6M11.5 11.4l1-1.6M14.8 10.2l1-1.6" />
  </Svg>
);

export const SparkleIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3.5c.7 4.2 2.3 5.8 6.5 6.5-4.2.7-5.8 2.3-6.5 6.5-.7-4.2-2.3-5.8-6.5-6.5 4.2-.7 5.8-2.3 6.5-6.5Z" />
    <path d="M18.8 15.2c.3 1.9 1 2.7 3 3-2 .3-2.7 1-3 3-.3-2-1-2.7-3-3 2-.3 2.7-1.1 3-3Z" />
  </Svg>
);

export const InstagramIcon = ({ className = "w-5 h-5", ...p }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" className={className} aria-hidden="true" {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const WhatsAppIcon = ({ className = "w-5 h-5", ...p }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...p}>
    <path d="M12 2.5A9.5 9.5 0 0 0 3.6 16.7L2.5 21.5l4.9-1.2A9.5 9.5 0 1 0 12 2.5Zm5.4 13.4c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.2-3.5-.7-3-1.2-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4-.1.6.4l.8 2c.1.2.1.4 0 .6l-.4.6-.5.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.4 0 .1 0 .7-.2 1.3Z" />
  </svg>
);

export const FacebookIcon = ({ className = "w-5 h-5", ...p }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...p}>
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
  </svg>
);

export const HeartCommentIcon = ({ className = "w-5 h-5", ...p }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...p}>
    <path d="M12 21S3.5 16.3 3.5 9.8C3.5 6.9 5.8 5 8.3 5c1.6 0 3 .9 3.7 2.1C12.7 5.9 14.1 5 15.7 5c2.5 0 4.8 1.9 4.8 4.8C20.5 16.3 12 21 12 21Z" />
  </svg>
);
