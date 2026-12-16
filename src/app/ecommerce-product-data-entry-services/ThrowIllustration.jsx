function Throw({ colour, transform }) {
  return (
    <g transform={transform} fill={colour}>
      <path d="M10 30 121 0l67 30v36L76 100 9 67Q-1 63 9 54 0 49 10 43 3 37 10 30Z" />
      <path d="M76 64 188 30v36L76 100Z" fill="url(#fold-shade)" />
      <path d="M10 30 76 64v36L9 67Q-1 63 9 54 0 49 10 43 3 37 10 30Z" fill="url(#fold-shade)" />
      <path d="m9 43 67 34 112-34M9 54l67 34 112-34" stroke="#071824" strokeOpacity=".45" strokeWidth="2" fill="none" />
      <path d="M10 30 121 0l67 30L76 64Z" fill="url(#herringbone)" />
      <g stroke="#fbedcf" strokeOpacity=".88" fill="none">
        <path d="m31 41 114-31m-108 34 114-31" strokeWidth="2.5" />
        <path d="m24 37 114-30M44 47l114-31" />
      </g>
      <path d="m10 30 66 34 112-34" fill="none" stroke="#fff" strokeOpacity=".3" />
      {Array.from({ length: 18 }, (_, i) => (
        <path key={i} d="M0 0q2 6 -1 12l1 4" stroke="#f4e4bd" fill="none" strokeWidth="2.4"
          transform={`translate(${10 + i * 3.82} ${66 + i * 1.9})`} />
      ))}
    </g>
  );
}

export default function ThrowIllustration() {
  return (
    <svg viewBox="0 0 260 222" role="img" aria-label="Folded woven cotton throws in navy and clay">
      <defs>
        <linearGradient id="fold-shade" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#071a2d" stopOpacity=".15" />
          <stop offset="1" stopColor="#071a2d" stopOpacity=".55" />
        </linearGradient>
        <pattern id="herringbone" width="10" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
          <path d="m0 1 5 3 5-3" fill="none" stroke="#fff" strokeWidth="1.5" strokeOpacity=".28" />
          <path d="m0 3 5 3 5-3" fill="none" stroke="#081d31" strokeOpacity=".18" />
        </pattern>
        <filter id="stack-shade" x="-30%" y="-30%" width="160%" height="175%">
          <feDropShadow dx="1" dy="9" stdDeviation="7" floodColor="#051a2a" floodOpacity=".32" />
        </filter>
      </defs>
      <g filter="url(#stack-shade)">
        <Throw colour="#b65c3a" transform="translate(47 83)" />
      </g>
      <g filter="url(#stack-shade)">
        <Throw colour="#234c72" transform="translate(4 22) rotate(-5 90 55) scale(1.08)" />
      </g>
    </svg>
  );
}
