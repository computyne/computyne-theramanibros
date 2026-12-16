const paths = {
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
