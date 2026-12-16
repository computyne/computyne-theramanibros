const paths = {
  alert: (
    <>
      <path d="M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3Z"/>
      <path d="M12 9v5m0 3h.01"/>
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/>
    </>
  ),
  pin: (
    <>
      <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  truck: (
    <>
      <path d="M2 5h12v12H2zM14 9h4l4 4v4h-8M17 9v5h5" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
  factory: (
    <>
      <path d="M3 21V9l6 4V8l6 4V4h5v17zM6 17h2m4 0h2m3 0h2" />
    </>
  ),
  shop: (
    <>
      <path d="M3 10l2-6h14l2 6v2a3 3 0 0 1-5 2 3 3 0 0 1-4 0 3 3 0 0 1-4 0 3 3 0 0 1-5-2zM5 15v6h14v-6M10 21v-5h4v5" />
    </>
  ),
  bank: (
    <>
      <path d="M2 8l10-5 10 5v2H2zM4 20h16M2 22h20M6 10v10m6-10v10m6-10v10" />
    </>
  ),
  medical: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M10 8h4v3h3v4h-3v3h-4v-3H7v-4h3z" />
    </>
  ),
  energy: <path d="M13 2L4 14h7l-1 8 10-13h-7z" />,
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
