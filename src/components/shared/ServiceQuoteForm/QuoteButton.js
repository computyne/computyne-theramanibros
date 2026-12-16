'use client';

export const QUOTE_INTENT_EVENT = 'computyne:quote-intent';

const PENDING_SCROLL_KEY = 'computyne:pending-scroll';

export function enquiryContext(element, intent = element.dataset.quoteIntent) {
  if (!intent) return;
  return {
    intent,
    selection: element.dataset.hrSelected || '',
    button: element.innerText.replace(/[↗→↓]/g, '').trim(),
    originPage: window.location.pathname,
  };
}

export function rememberSection(path, target, context) {
  try {
    sessionStorage.setItem(PENDING_SCROLL_KEY, JSON.stringify({path, target, context, time: Date.now()}));
  } catch {
    // The contact page still works when storage is disabled.
  }
}

// The form consumes enquiry context after mounting, even on streamed routes.
// The global navigation handler consumes ordinary section jumps separately.
export function takePendingSection(forEnquiry) {
  try {
    const pending = JSON.parse(sessionStorage.getItem(PENDING_SCROLL_KEY) || 'null');
    if (!pending || Boolean(pending.context?.intent) !== forEnquiry) return null;
    if (pending.path !== window.location.pathname) return null;
    sessionStorage.removeItem(PENDING_SCROLL_KEY);
    return Date.now() - pending.time < 60000 ? pending : null;
  } catch {
    return null;
  }
}

export function isSiteChrome(element) {
  return Boolean(element?.closest('header, footer, nav, [role="navigation"], [data-site-chrome], dialog'));
}

function visible(element) {
  return Boolean(element && element.getClientRects().length && !element.closest('[hidden], [inert]'));
}

export function findQuoteTarget(targetId = 'get-a-quote') {
  const exact = document.getElementById(targetId);
  if (visible(exact)) return exact;
  if (targetId !== 'get-a-quote') return null;
  // Older service pages keep working with their existing local form sections.
  return Array.from(document.querySelectorAll('[data-quote-target], #home-quote, #quote-request, .cs-quoteFormSection, .bl-compactQuote'))
    .find(el => visible(el) && (el.hasAttribute('data-quote-target') || el.matches('form') || el.querySelector('form'))) || null;
}

export function scrollToQuote(target, context) {
  if (!target) return false;
  const detail = typeof context === 'string' ? {intent: context} : context;
  if (detail?.intent) target.dispatchEvent(new CustomEvent(QUOTE_INTENT_EVENT, {detail}));
  // In the stacked layout take visitors directly to the fields.
  if (target.matches('[data-quote-target]') && window.matchMedia('(max-width: 1000px)').matches) {
    target = target.querySelector('[data-quote-panel]') || target;
  }

  // Remove any existing fragment only; preserve pathname, query, and Next.js history state.
  if (window.location.hash || window.location.href.endsWith('#')) {
    window.history.replaceState(window.history.state, '', window.location.href.split('#')[0]);
  }
  const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const headers = Array.from(document.querySelectorAll('header, [data-computyne-header]'));
  const headerBottom = headers.reduce((bottom, header) => {
    const rect = header.getBoundingClientRect();
    const position = getComputedStyle(header).position;
    return (position === 'fixed' || position === 'sticky') && visible(header) && rect.top <= 1 && rect.bottom > 0
      ? Math.max(bottom, rect.bottom) : bottom;
  }, 0);
  const offset = Math.max(margin, headerBottom + 20, 20);
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Pages using ScrollSmoother position the content independently of window.scrollY.
  if (!target.dispatchEvent(new CustomEvent('computyne:scroll-to-section', {
    bubbles: true, cancelable: true, detail: {offset, animate},
  }))) return true;
  target.focus({preventScroll: true});
  window.scrollTo({
    top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset),
    behavior: animate ? 'smooth' : 'instant',
  });
  return true;
}

// A genuine native button: no href, no hash navigation, no document click dependency.
export default function QuoteButton({children, className, intent, selection, targetId = 'get-a-quote', fallbackHref = '/contact-us', beforeScroll}) {
  function handleClick(event) {
    const context = enquiryContext(event.currentTarget, intent || 'quote');
    beforeScroll?.();
    if (!scrollToQuote(findQuoteTarget(targetId), context) && fallbackHref) {
      rememberSection(fallbackHref, 'quote-request', context);
      window.location.assign(fallbackHref);
    }
  }
  return <button type="button" className={className} data-quote-button="true" data-quote-for={targetId} data-hr-selected={selection} data-quote-intent={intent || 'quote'} onClick={handleClick}>{children}</button>;
}
