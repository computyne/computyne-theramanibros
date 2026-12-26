"use client";

import {useEffect, useRef, useState} from "react";
import Icon from "@/app/_data-services-shared/HireIcon";

export default function PostNavigation({items, path}) {
  const [active, setActive] = useState(items[0]?.id);
  const [progress, setProgress] = useState(0);
  const list = useRef(null);
  useEffect(() => {
    const panel = list.current;
    const link = panel.querySelector('[aria-current="location"]');
    if (!link || panel.scrollHeight <= panel.clientHeight) return;
    const delta = link.getBoundingClientRect().top - panel.getBoundingClientRect().top;
    if (delta < 0 || delta + link.offsetHeight > panel.clientHeight) {
      panel.scrollTop += delta - (panel.clientHeight - link.offsetHeight) / 2;
    }
  }, [active]);
  useEffect(() => {
    const targets = items.map(item => document.getElementById(item.id)).filter(Boolean);
    const body = document.querySelector(".post-main");
    const update = () => {
      const current = targets.filter(el => el.getBoundingClientRect().top <= 160).at(-1);
      setActive((current || targets[0])?.id);
      const box = body.getBoundingClientRect();
      setProgress(Math.min(1, Math.max(0, (100 - box.top) / Math.max(1, box.height - innerHeight + 100))));
    };
    update();
    window.addEventListener("scroll", update, {passive: true});
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return <nav className="post-nav" aria-label="In this article">
    <div className="post-nav-title">
      <Icon name="list" size={20}/>In this article
      <progress aria-label="Reading progress" value={progress} max="1"/>
    </div>
    <ol ref={list}>{items.map(({id, label, intent}, i) =>
      <li key={id}>
        <a href={`${path}#${id}`} data-scroll-target={id} data-quote-intent={intent} aria-current={active === id ? "location" : undefined}>
          <span aria-hidden="true">{String(i + 1).padStart(2,"0")}</span>{label}
        </a>
      </li>
    )}</ol>
  </nav>;
}
