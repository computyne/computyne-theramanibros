// The two covers and their dimensions illustrate the supplier row in the sample.
export default function Covers() {
  return (
    <svg viewBox="0 0 400 310" role="img" aria-label="Two patterned blue cotton cushion covers, each 45 by 45 centimetres">
      <defs>
        <pattern id="cotton-print" patternUnits="userSpaceOnUse" width="44" height="44">
          <rect width="44" height="44" fill="#0f596e" />
          <path d="M0 22 22 0l22 22-22 22Z" fill="#196b7a" stroke="#74b0b3" strokeWidth="1.4"/>
          <path d="M22 4Q29 13 22 22 15 13 22 4M22 40Q15 31 22 22 29 31 22 40M4 22Q13 15 22 22 13 29 4 22M40 22Q31 29 22 22 31 15 40 22" fill="#efead7"/>
          <path d="M0 11 11 0M33 0l11 11M44 33 33 44M11 44 0 33" stroke="#69a1a8" fill="none" strokeWidth="2"/>
          <circle cx="22" cy="22" r="3" fill="#e5b17d" />
        </pattern>
        <pattern id="cotton-weave" width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 0H3" stroke="#fff" strokeOpacity=".22"/>
          <path d="M1 0V3" stroke="#082634" strokeOpacity=".26"/>
        </pattern>
        <linearGradient id="cotton-fold" x2="1" y2=".25">
          <stop stopColor="#031b28" stopOpacity=".3"/>
          <stop offset=".07" stopColor="#fff" stopOpacity=".14"/>
          <stop offset=".43" stopColor="#fff" stopOpacity=".01"/>
          <stop offset=".51" stopColor="#0a1931" stopOpacity=".15"/>
          <stop offset=".53" stopColor="#fff" stopOpacity=".1"/>
          <stop offset=".96" stopColor="#fff" stopOpacity=".01"/>
          <stop offset="1" stopColor="#062742" stopOpacity=".35"/>
        </linearGradient>
        <filter id="cotton-shadow" x="-40%" y="-40%" width="180%" height="200%">
          <feDropShadow dx="0" dy="9" stdDeviation="9" floodColor="#092e3b" floodOpacity=".24"/>
        </filter>
        <path id="cotton-square" d="M0 0 Q106 6 206 0 Q200 110 206 206 Q94 202 0 206 Q5 112 0 0Z"/>
        <g id="cover">
          <use href="#cotton-square" fill="url(#cotton-print)" stroke="#103f51" strokeWidth="4" strokeLinejoin="round"/>
          <use href="#cotton-square" fill="url(#cotton-weave)"/>
          <use href="#cotton-square" fill="url(#cotton-fold)"/>
          <use href="#cotton-square" fill="none" stroke="#fcf4d9" strokeWidth="1.4" strokeDasharray="2 2" transform="translate(5 5) scale(.951)"/>
        </g>
      </defs>
      <g filter="url(#cotton-shadow)">
        <use href="#cover" transform="translate(64 58) rotate(-12 103 103)"/>
      </g>
      <g filter="url(#cotton-shadow)">
        <use href="#cover" x="126" y="36"/>
        <path d="M332 202h17v35h-17" fill="#f9f6e9" stroke="#cad3cd"/>
        <path d="M338 207v25m4-25v25" stroke="#9baaa8" strokeWidth="1.6" strokeDasharray="1 2"/>
      </g>
      <path d="M126 262h206m-206-6v12m206-12v12M353 36v206m-6-206h12m-12 206h12" stroke="#416772" strokeWidth="1.3"/>
      <g fontSize="16" fontWeight="650" textAnchor="middle" fill="#164655">
        <text x="229" y="286">45 cm</text>
        <text transform="translate(378 139) rotate(90)">45 cm</text>
      </g>
    </svg>
  );
}
