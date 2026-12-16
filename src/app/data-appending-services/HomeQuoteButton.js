'use client';
import { ScrollSmoother } from '@/libs/gsap.config';

export default function HomeQuoteButton({ className, children, targetId = 'home-quote' }) {
  function navigate() {
    const target = document.getElementById(targetId);
    if (!target) return;
    const header = document.querySelector('[data-computyne-header]') || document.querySelector('header');
    const offset = Math.ceil(header?.getBoundingClientRect().height || 88) + 24;
    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const smoother = ScrollSmoother.get();
    target.focus({ preventScroll: true });
    if (smoother) {
      smoother.scrollTo(target, animate, `top ${offset}px`);
    } else {
      window.scrollTo({ top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset), behavior: animate ? 'smooth' : 'instant' });
    }
  }
  return <button type="button" className={className} onClick={navigate}>{children}</button>;
}
