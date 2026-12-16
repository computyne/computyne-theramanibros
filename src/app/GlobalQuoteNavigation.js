'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { enquiryContext, findQuoteTarget, rememberSection, scrollToQuote, takePendingSection } from '@/components/shared/ServiceQuoteForm/QuoteButton';

function fragmentId(hash) {
  const id = hash.slice(1);
  try { return decodeURIComponent(id); } catch { return id; }
}

function findTarget(id) {
  return findQuoteTarget(id) || (id === 'quote-request' ? findQuoteTarget() : null);
}

function revealPanel(id) {
  const panel = document.getElementById(id)?.closest('[role="tabpanel"][hidden]');
  if (!panel) return false;
  const tab = document.getElementById(panel.getAttribute('aria-labelledby'));
  if (!tab?.matches('button[type="button"][role="tab"]') || tab.getAttribute('aria-controls') !== panel.id) return false;
  tab.click();
  return true;
}

export default function GlobalQuoteNavigation() {
  const pathname = usePathname();

  useEffect(() => {
    let retry;
    // A routed section or a newly opened tab can mount after the navigation.
    function follow(target, context, remaining = 12) {
      window.clearTimeout(retry);
      // Until the fixed header mounts, its temporary spacer shifts article anchors.
      const ready = !remaining || !document.querySelector('[data-header-pending]');
      if (ready && scrollToQuote(findTarget(target), context)) return;
      if (remaining === 12) revealPanel(target);
      if (remaining > 0) retry = window.setTimeout(() => follow(target, context, remaining - 1), 100);
    }

    function handleClick(event) {
      if (event.defaultPrevented || event.button !== 0) return;
      const button = event.target.closest?.('button[type="button"][data-scroll-target]');
      if (button) {
        follow(button.dataset.scrollTarget, enquiryContext(button));
        return;
      }
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a');
      if (!(link instanceof HTMLAnchorElement) || link.hasAttribute('data-hire-entry-enquiry') ||
          link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
      if (link.href && link.origin !== window.location.origin) return;

      // Read legacy and dynamically inserted links on click. Rewriting their
      // attributes on mount can race React hydration of a streamed page.
      const {quoteScroll, homeQuoteScroll} = link.dataset;
      const scrollTarget = link.dataset.scrollTarget || fragmentId(link.hash);
      const scrollPath = link.dataset.scrollPath || (link.hash ? link.pathname : undefined);
      const href = link.getAttribute('href');
      if ((href === '' || href === '#') && !scrollTarget) {
        event.preventDefault();
        return;
      }
      if (!scrollTarget && quoteScroll !== 'true' && homeQuoteScroll !== 'true') {
        if (link.pathname === '/contact-us' && window.location.pathname !== link.pathname) {
          rememberSection(link.pathname, null, enquiryContext(link, 'contact'));
        }
        return;
      }

      const id = scrollTarget || 'quote-request';
      const local = scrollPath ? scrollPath === window.location.pathname
        : Boolean(scrollTarget) || link.pathname === window.location.pathname;
      if (local && (findTarget(id) || link.pathname === window.location.pathname)) {
        event.preventDefault();
        const context = enquiryContext(link);
        if (link.closest('dialog')) requestAnimationFrame(() => follow(id, context));
        else follow(id, context);
        return;
      }

      const path = scrollPath || link.pathname;
      if (!scrollTarget || !path || path === window.location.pathname) return;
      rememberSection(path, id, enquiryContext(link));
      if (link.hash) {
        event.preventDefault();
        window.location.assign(link.pathname + link.search);
      }
    }

    function followLocation() {
      const {location, history} = window;
      const id = fragmentId(location.hash);
      if (location.href.includes('#')) history.replaceState(history.state, '', location.href.split('#')[0]);
      const pending = takePendingSection(false);
      if (id) follow(id);
      else if (pending?.target) follow(pending.target);
    }

    document.addEventListener('click', handleClick, true);
    window.addEventListener('hashchange', followLocation);
    const initial = window.setTimeout(followLocation, 0);
    return () => {
      window.clearTimeout(initial);
      window.clearTimeout(retry);
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('hashchange', followLocation);
    };
  }, [pathname]);
  return null;
}
