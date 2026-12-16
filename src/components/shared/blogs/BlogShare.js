"use client";
import {useState} from "react";
export default function BlogShare({slug,title}) {
 const [status,setStatus]=useState("");
 const url=`https://www.computyne.com/blog/${slug}`;
 const u=encodeURIComponent(url), t=encodeURIComponent(title);
 return <section className="bl-share" aria-label="Share article"><h2>Share this insight</h2><div><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`} target="_blank" rel="noopener noreferrer">X ↗</a><a href={`mailto:?subject=${t}&body=${u}`}>Email</a><button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(url);setStatus("Link copied");}catch{setStatus(url);}}}>Copy link</button></div><p role="status">{status}</p></section>;
}
