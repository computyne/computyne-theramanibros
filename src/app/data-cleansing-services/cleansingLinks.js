const origin = 'https://www.computyne.com';

export function normaliseServicePath(href) {
  if (typeof href !== 'string' || !/^(?:https?:\/\/|\/(?!\/))/.test(href)) return null;
  try {
    const target = new URL(href, origin);
    if (target.origin !== origin) return null;
    return target.pathname.replace(/\/{2,}/g, '/').replace(/\/+$/, '').toLowerCase() || '/';
  } catch { return null; }
}

export function distinctRelatedServices(candidates, solutions) {
  const seen = new Set(solutions.map(item => normaliseServicePath(item.href)).filter(Boolean));
  return candidates.filter(item => {
    const path = normaliseServicePath(item.href);
    if (!path || seen.has(path)) return false;
    seen.add(path);
    return true;
  });
}

export function localDestination(href) {
  try {
    const destination = new URL(href, origin);
    return destination.origin === origin ? destination.pathname + destination.search + destination.hash : href;
  } catch { return href; }
}
