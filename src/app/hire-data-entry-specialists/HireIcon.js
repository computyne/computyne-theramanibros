import React from "react";
const paths = {
  heart: (
    <path d="M12 21s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12z" />
  ),
  zap: <path d="M13 2 4 14h7l-1 8 10-13h-8z" />,
  sliders: <path d="M4 6h16M4 12h16M4 18h16M8 3v6M15 9v6M10 15v6" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5z" />
  ),
  plane: (
    <>
      <path d="M2 12l8-3V3l3-1 2 7 7 3v3l-7-1v5l3 2v1l-6-1-6 1v-1l3-2v-5l-7 1z" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8" cy="8" r="1.5" />
      <path d="m3 17 6-6 4 4 3-3 5 5" />
    </>
  ),
  home: (
    <>
      <path d="M3 10 12 3l9 7v11H3zM9 21v-7h6v7" />
    </>
  ),
  truck: (
    <>
      <path d="M2 5h12v12H2zM14 9h4l4 4v4h-8" />
      <circle cx="6" cy="18" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="18" cy="18" r="2.5" fill="currentColor" stroke="none" />
    </>
  ),
  warehouse: (
    <>
      <path d="M2 10l10-7 10 7v11H2zM6 21V12h12v9M6 15h12M6 18h12" />
    </>
  ),
  route: (
    <>
      <circle cx="5" cy="5" r="2" />
      <circle cx="19" cy="19" r="2" />
      <path d="M7 5h9a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h9" />
    </>
  ),
  ship: (
    <>
      <path d="M3 14l9-4 9 4-3 6H6zM7 12V5h10v7M12 5V2M2 22c3-2 5 2 8 0s5 2 8 0 3 0 4 0" />
    </>
  ),
  tag: (
    <>
      <path d="M3 4h9l9 9-8 8-10-10z" />
      <circle cx="8" cy="8" r="1.5" />
    </>
  ),
  barcode: <path d="M3 5v14m3-14v14m4-14v14m2-14v14m4-14v14m2-14v14m3-14v14" />,
  trend: <path d="M3 18l6-6 4 3 7-10M14 5h6v6" />,
  percent: (
    <>
      <circle cx="7" cy="7" r="3" />
      <circle cx="17" cy="17" r="3" />
      <path d="M5 19L19 5" />
    </>
  ),
  bell: (
    <>
      <path d="M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 21h4" />
    </>
  ),
  search: (
    <>
      <circle cx="10" cy="10" r="6" />
      <path d="M15 15l6 6" />
    </>
  ),
  store: (
    <>
      <path d="M4 10v11h16V10M3 10l2-7h14l2 7M9 21v-7h6v7" />
      <path d="M3 10c0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="3" width="18" height="14" rx="2" />
      <path d="M8 21h8M12 17v4M6 13l4-4 3 2 4-4" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3L2 20h20zM12 9v5m0 3h.01" />
    </>
  ),
  building: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M8 7h2m4 0h2M8 11h2m4 0h2M8 15h2m4 0h2M10 21v-3h4v3" />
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
