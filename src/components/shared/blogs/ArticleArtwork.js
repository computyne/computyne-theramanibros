import Icon from "@/app/_data-services-shared/HireIcon";

// Fine, tapered traces connect the hero photograph to the text column.
export function ArticleWave() {
  return <svg className="post-wave" viewBox="0 0 1100 250" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="article-flow">
        <stop stopColor="#39dfdd" stopOpacity="0"/>
        <stop offset=".35" stopColor="#59ded6"/>
        <stop offset=".72" stopColor="#92e9fd"/>
        <stop offset="1" stopColor="#b1e8fd" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <g stroke="url(#article-flow)">
      {Array.from({length:18}, (_,i) =>
        <path key={i} d={`M-10 ${200+i*3} C200 ${205-i*8} 295 ${-70+i*15} 560 ${93+i*5} S850 ${255-i*9} 1120 ${12+i*3}`}
          strokeWidth={i%5 === 0 ? 1.3 : .8} strokeDasharray={i%5 === 0 ? "none" : "1 5"} opacity={i%5 === 0 ? .42 : .74}/>
      )}
    </g>
  </svg>;
}

export function ArticleArtwork({icon, badge}) {
  return <span className="post-art" aria-hidden="true">
    <span className="post-sheet"><Icon name={icon} size={32}/><i/><i/><i/></span>
    <span className="post-seal"><Icon name={badge} size={25}/></span>
  </span>;
}
