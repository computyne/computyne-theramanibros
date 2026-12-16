import s from "./GuideArtwork.module.css";

export default function GuideArtwork({item, compact = false}) {
  return <img className={s.photo} data-guide-art={item.guide}
    src={compact ? item.smallImg : item.img}
    srcSet={`${item.smallImg} 600w, ${item.img} 1500w`}
    sizes={compact ? "(max-width: 760px) 95vw, 480px" : "(max-width: 760px) 100vw, min(56vw, 1080px)"}
    alt={compact ? "" : item.imgAlt} width="1500" height="1000"
    fetchPriority={compact ? "auto" : "high"} loading={compact ? "lazy" : "eager"}/>;
}
