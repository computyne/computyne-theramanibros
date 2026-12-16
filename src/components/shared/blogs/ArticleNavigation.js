
"use client";

import { useEffect, useState } from "react";

export default function ArticleNavigation({ items = [] }) {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(items[0]?.id || "");

  useEffect(() => {
    const update = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;

      setProgress(
        max > 0
          ? Math.min(100, Math.max(0, (window.scrollY / max) * 100))
          : 0
      );

      const current = items
        .map((item) => ({
          ...item,
          top:
            document
              .getElementById(item.id)
              ?.getBoundingClientRect().top ?? Infinity,
        }))
        .filter((item) => item.top <= 190)
        .at(-1);

      if (current) setActive(current.id);
    };

    update();

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <>
      <div className="bl-readingProgress" aria-hidden="true">
        <progress max={100} value={progress} />
      </div>

      <div className="bl-toc">
        <b>IN THIS ARTICLE</b>

        {items.map((t, i) => (
          <a
            href="."
            data-scroll-target={t.id}
            key={t.id}
            aria-current={active === t.id ? "location" : undefined}
            className={active === t.id ? "is-active" : ""}
            onClick={(event) => {
              event.preventDefault();

              const target = document.getElementById(t.id);

              if (!target) return;

              // Remove existing hash from the URL
              if (window.location.hash) {
                window.history.replaceState(
                  window.history.state,
                  "",
                  window.location.pathname + window.location.search
                );
              }

              // Navigate without changing the URL
              target.scrollIntoView({
                behavior: window.matchMedia(
                  "(prefers-reduced-motion: reduce)"
                ).matches
                  ? "instant"
                  : "smooth",
                block: "start",
              });

              setActive(t.id);
            }}
          >
            <i>{String(i + 1).padStart(2, "0")}</i>

            <span>
              {t.label
                .replace(/&amp;/g, "&")
                .replace(/&nbsp;/g, " ")}
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
