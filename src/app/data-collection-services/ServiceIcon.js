const paths = {
  database: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0" />
    </>
  ),
  merge: (
    <>
      <path d="M3 5h4c5 0 5 7 9 7h5M3 19h4c5 0 5-7 9-7m1-4 4 4-4 4" />
      <circle cx="3" cy="5" r="1" />
      <circle cx="3" cy="19" r="1" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M2 20v-3a7 7 0 0 1 14 0v3M16 4a3 3 0 0 1 0 6m2 3a6 6 0 0 1 4 6" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  building: (
    <>
      <path d="M3 21h18M5 21V3h14v18M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3" />
    </>
  ),
  cloud: <path d="M6 19h12a4 4 0 0 0 1-8 7 7 0 0 0-13-2 5 5 0 0 0 0 10z" />,
  filter: <path d="M3 4h18l-7 9v6l-4 2v-8z" />,
  refresh: (
    <>
      <path d="M20 8a9 9 0 0 0-15-3L2 8m0-6v6h6m-4 8a9 9 0 0 0 15 3l3-3m0 6v-6h-6" />
    </>
  ),
  spark: (
    <>
      <path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" />
      <circle cx="12" cy="10" r="2" />
    </>
  ),
  school: (
    <>
      <path d="m2 9 10-6 10 6-10 6zM6 12v6c4 3 8 3 12 0v-6M22 9v8" />
    </>
  ),
  phone: <path d="M3 4h5l2 5-3 2c2 4 4 6 8 8l2-3 5 2v4C11 23 1 13 3 4z" />,
  sliders: (
    <>
      <path d="M4 3v18M12 3v18M20 3v18" />
      <rect x="1.5" y="6" width="5" height="4" rx="1" fill="currentColor" />
      <rect x="9.5" y="13" width="5" height="4" rx="1" fill="currentColor" />
      <rect x="17.5" y="8" width="5" height="4" rx="1" fill="currentColor" />
    </>
  ),

  truck: (
    <>
      <path d="M2 5h13v12H2zM15 9h4l3 4v4h-7" />
      <circle cx="6" cy="18" r="2" fill="currentColor" />
      <circle cx="18" cy="18" r="2" fill="currentColor" />
      <path d="M18 10v3h4" />
    </>
  ),
  van: (
    <>
      <path d="M3 7h11l5 4 2 5H3zM14 7v6h6" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </>
  ),
  ship: (
    <>
      <path d="M3 14l9-4 9 4-3 6H6zM7 12V6h10v6M10 6V3h4v3M2 22c2-2 3-2 5 0 2-2 3-2 5 0 2-2 3-2 5 0 2-2 3-2 5 0" />
    </>
  ),
  plane: <path d="M22 2L14 22l-3-8-8-3L22 2zM11 14l6-7" />,
  rail: (
    <>
      <rect x="5" y="3" width="14" height="15" rx="3" />
      <path d="M5 12h14M8 18l-3 4m11-4 3 4M8 7h8" />
      <circle cx="8" cy="15" r=".7" />
      <circle cx="16" cy="15" r=".7" />
    </>
  ),
  rate: (
    <>
      <path d="M3 5h18M3 19h18M5 9l14 6" />
      <circle cx="7" cy="14" r="2" />
      <circle cx="17" cy="10" r="2" />
    </>
  ),
  recovery: (
    <>
      <path d="M3 12a9 9 0 1 1 2.7 6.5M3 12V5m0 7h7M10 9h5m-5 6h5m-3-8v10" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3L2 20h20L12 3zM12 9v5m0 3h.01" />
    </>
  ),
  factory: (
    <>
      <path d="M3 21V10l6 4V9l6 4V3h5v18zM7 17h2m3 0h2m3 0h1" />
    </>
  ),
  cross: <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />,
  cart: (
    <>
      <path d="M2 4h3l3 12h11l3-9H6" />
      <circle cx="10" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
    </>
  ),
  temp: (
    <>
      <path d="M9 15V5a3 3 0 0 1 6 0v10a5 5 0 1 1-6 0zM12 9v9" />
    </>
  ),
  route: (
    <>
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="M7 6h7a4 4 0 0 1 0 8H9a2 2 0 0 0 0 4h8" />
    </>
  ),
  search: (
    <>
      <circle cx="10" cy="10" r="6" />
      <path d="M14 14l7 7" />
    </>
  ),
  invoice: (
    <>
      <path d="M6 3h9l4 4v14H6zM15 3v5h4M9 12h7M9 16h7" />
    </>
  ),
  entry: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M4 9h16M10 9v11M13 13h4M13 17h4" />
    </>
  ),
  verify: (
    <>
      <path d="M12 3l8 4v5c0 5-3 7-8 10-5-3-8-5-8-10V7zM8 12l3 3 5-6" />
    </>
  ),
  po: (
    <>
      <rect x="5" y="5" width="14" height="16" rx="2" />
      <rect x="9" y="2" width="6" height="5" rx="1" />
      <path d="M9 12h6M9 16h6" />
    </>
  ),
  receipt: (
    <>
      <path d="M5 3h14v18l-3-2-4 2-4-2-3 2zM8 8h8M8 12h8M8 16h4" />
    </>
  ),
  food: (
    <>
      <path d="M4 11h16c0 5-3 9-8 9s-8-4-8-9zM3 11h18M9 8c-2-2 2-3 0-6M15 8c-2-2 2-3 0-6M8 22h8" />
    </>
  ),
  box: (
    <>
      <path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 5 9-5M12 12v9M7 5l9 5" />
    </>
  ),
  ai: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="3" />
      <path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M10 10h4v4h-4z" />
    </>
  ),
  check: <path d="M5 12l4 4 10-10" />,
  arrow: <path d="M3 12h17m-6-6 6 6-6 6" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h4" />
    </>
  ),
  chart: (
    <>
      <path d="M4 3v17h17M8 16v-4m5 4V7m5 9V4" />
    </>
  ),
  link: (
    <>
      <path
        d="M9 15l6-6m-7 8-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2-1 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0"
        transform="translate(1 0)"
      />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 3" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18M5 7h14M5 17h14" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3h.01" />
    </>
  ),
  layers: (
    <>
      <path d="M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4" />
    </>
  ),
  code: (
    <>
      <path d="M8 6l-6 6 6 6m8-12 6 6-6 6M14 4l-4 16" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3" />
    </>
  ),
};
export default function Icon({ name = "invoice", size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name] || paths.invoice}
    </svg>
  );
}
