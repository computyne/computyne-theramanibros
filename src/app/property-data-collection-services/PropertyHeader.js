'use client';

import {useEffect} from 'react';

/** Adapt the existing fixed header's contrast to the section behind it. */
export default function PropertyHeader() {
  useEffect(() => {
    const body=document.body;
    const shell=document.querySelector('[data-property-shell]') || document.getElementById('property-data-collection-main')?.parentElement;
    if (!shell) return undefined;

    let frame=0;
    let disposed=false;
    body.setAttribute('data-property-header','dark');

    function measure() {
      frame=0;
      if (disposed) return;
      const header=document.querySelector('header[data-computyne-header]');
      const headerHeight=header?.getBoundingClientRect().height || 80;
      const sampleY=headerHeight/2;
      const sampleX=window.innerWidth/2;
      const regions=Array.from(shell.querySelectorAll('[data-property-tone], footer'));
      let tone=window.scrollY<=1 ? 'dark' : 'light';

      // Later descendants take precedence when a region contains a themed inset.
      for (const region of regions) {
        const rect=region.getBoundingClientRect();
        if (rect.width<=0 || rect.height<=0 || rect.top>sampleY || rect.bottom<=sampleY || rect.left>sampleX || rect.right<=sampleX) continue;
        const candidate=region.getAttribute('data-property-tone') || (region.tagName==='FOOTER' ? 'dark' : null);
        if (candidate==='light' || candidate==='dark') tone=candidate;
      }

      if (body.getAttribute('data-property-header')!==tone) body.setAttribute('data-property-header',tone);
    }

    function schedule() {
      if (!disposed && !frame) frame=window.requestAnimationFrame(measure);
    }

    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    const resizeObserver=typeof ResizeObserver==='undefined' ? null : new ResizeObserver(schedule);
    resizeObserver?.observe(shell);
    const portalObserver=typeof MutationObserver==='undefined' ? null : new MutationObserver(schedule);
    portalObserver?.observe(body,{childList:true});
    document.fonts?.ready.then(schedule);
    schedule();

    return () => {
      disposed=true;
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      resizeObserver?.disconnect();
      portalObserver?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      body.removeAttribute('data-property-header');
    };
  },[]);

  return null;
}
