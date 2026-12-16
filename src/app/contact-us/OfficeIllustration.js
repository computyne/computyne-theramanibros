import art from './officeIllustration.module.css';

export default function OfficeIllustration({country, code}) {
  const denver = code === 'US';
  return <div className={denver ? art.denver : art.gandhinagar}>
    <div className={art.scene} aria-hidden="true">
      <i className={art.sun}/>
      {denver ? <>
        <div className={art.peaks}/><div className={art.snow}/><div className={art.foothills}/>
        <div className={art.skyline}>
          {[32,48,74,52,95,66,42,60].map((height,i) =>
            <i key={i} style={{height:height+'%'}}/>
          )}
        </div>
      </> : <>
        <div className={art.trees}/>
        <div className={art.museum}><i/></div>
        <div className={art.colonnade}/>
      </>}
      <div className={art.terrace}/>
    </div>
    <span className={art.country}>{country}</span>
  </div>;
}
