"use client";

import {useState} from "react";
import Icon from "@/app/_data-services-shared/HireIcon";

export default function PostShare({url, title}) {
  const [status, setStatus] = useState("");
  const link = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied");
    } catch {
      setStatus(url);
    }
  }
  return <section className="bl-share post-share" aria-label="Share article">
    <h2>Share this insight</h2>
    <div>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${link}`} target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="external" size={14}/></a>
      <a href={`https://twitter.com/intent/tweet?url=${link}&text=${text}`} target="_blank" rel="noopener noreferrer">X <Icon name="external" size={14}/></a>
      <a href={`mailto:?subject=${text}&body=${link}`}>Email</a>
      <button type="button" onClick={copy}>Copy link</button>
    </div>
    <output role="status">{status}</output>
  </section>;
}
