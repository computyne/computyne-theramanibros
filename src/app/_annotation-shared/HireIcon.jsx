const paths = {
  factory:"M3 21V9l6 4V8l6 4V3h4l2 18H3zm4-4h1m4 0h1m4 0h1",
  education:"m2 9 10-5 10 5-10 5-10-5zm4 2v6c4 3 8 3 12 0v-6m4-2v8",
  government:"m2 8 10-6 10 6H2zm2 3v7m5-7v7m6-7v7m5-7v7M2 21h20M3 18h18",
  travel:"M3 12l18-8-6 16-4-6-8-2zm8 2 10-10",
  marketing:"M3 10h4l12-6v16l-12-6H3zm4 4 2 6h3l-2-5M21 8v8",
  energy:"m13 2-9 12h7l-1 8 10-13h-8l1-7z",
  telecom:"M12 22V12m-4 10h8M12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7 5a7 7 0 0 0 0 10m10-10a7 7 0 0 1 0 10M4 2a11 11 0 0 0 0 16M20 2a11 11 0 0 1 0 16",
  construction:"M3 21h18M6 21V3h3v18M6 5h15l-3-3M18 5v8m-2 0h4v3h-4zM9 10l6-5",
  vehicle:"M3 17v-5l3-6h12l3 6v5H3zm0-5h18M5 17v3m14-3v3M6 14h2m8 0h2",
  leaf:"M4 20c0-10 6-15 16-16 0 10-5 16-12 16H4zm0 0L17 7",

  message:"M3 4h18v12H9l-6 5V4zm4 5h10M7 12h6",
  mail:"M3 5h18v14H3zM3 6l9 7 9-7",
  flag:"M4 22V3m0 2h7l2 3h7v10h-7l-2-3H4",
  cart:"M2 3h3l2 12h13l2-8H6m3 12a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
  document:"M5 2h10l4 4v16H5zM14 2v6h5M8 12h8m-8 4h8",
  research:"M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0Zm12 5 6 6M6 10h7m-5-3v6",
  entry:"M3 4h18v16H3zM3 9h18M9 9v11m3-7h6m-6 4h6",
  assistant:"M4 6h16v13H4zM8 3v6m8-6v6M4 11h16m-11 4h4",
  science:"M3 3v17h18M6 15l4-5 4 2 6-7m-4 0h4v4",
  prompt:"m8 6-6 6 6 6m8-12 6 6-6 6m-3-16-2 20",
  design:"m4 15 11-11 5 5L9 20l-6 1 1-6Zm9-9 5 5M4 15l5 5",
  team:"M4 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm8-3a3 3 0 1 1 1 6M1 21v-3a6 6 0 0 1 12 0v3m3-7c4 0 6 2 6 6",
  check:"m4 12 5 5 11-12",arrow:"M3 12h17m-6-6 6 6-6 6",external:"M5 19 19 5M6 5h13v13",
  clock:"M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0Zm9-5v6l4 2",
  brief:"M4 7h16v14H4zM8 7V3h8v4M4 12c5 3 11 3 16 0m-9 0v3h2v-3",
  review:"m12 2 8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6l8-4Zm-4 10 3 3 5-6",
  invoice:"M5 2h10l4 4v16l-3-2-3 2-3-2-5 2V2Zm9 0v5h5M8 11h8m-8 4h6",
  list:"M3 5h3v3H3zM9 6h12M3 11h3v3H3zm6 1h12M3 17h3v3H3zm6 1h12",
  house:"m2 11 10-8 10 8m-17-1v11h14V10m-9 11v-7h4v7",
  truck:"M2 5h12v12H2zM14 9h4l4 5v3h-8M4 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm12 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z",
  health:"M4 3h16v18H4zM9 12h6m-3-3v6",spark:"m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z",
  lock:"M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3", handover:"M2 7h17m-4-4 4 4-4 4m7 6H5m4-4-4 4 4 4"
};
export default function Icon({name, size=22}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name] || paths.brief}/></svg>;
}
