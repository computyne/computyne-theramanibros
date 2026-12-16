"use client";

import { useState } from "react";

/**
 * Blog cover image with a branded fallback.
 *
 * The onError handler lives here, in a Client Component, so it is never passed
 * from a Server Component (which React rejects). Server Components such as
 * BlogArticle and BlogCard import this file and only pass serialisable props.
 */
export default function CoverImage({ src, alt = "", label = "Insights", priority = false, className = "" }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <div className={`bl-cover ${className}`.trim()}>
      <div className="bl-coverFallback" aria-hidden={showImage ? "true" : undefined}>
        <b>COMPUTYNE</b>
        <span>{label}</span>
      </div>
      {showImage && (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
