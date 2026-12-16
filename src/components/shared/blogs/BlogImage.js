"use client";
import { useState } from "react";

/** Client-only boundary for browser image events and graceful 404 fallbacks. */
export default function BlogImage({ src, alt, className = "", priority = false, sizes = "100vw" }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return (
    <div className={`bl-imgFallback ${className}`} role="img" aria-label={alt || "Computyne insight image"}>
      <b>COMPUTYNE INSIGHTS</b><span>{alt || "Data and business operations"}</span>
    </div>
  );
  return <img src={src} alt={alt || "Computyne insight"} className={className}
    loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"}
    decoding="async" sizes={sizes} onError={() => setFailed(true)} />;
}
