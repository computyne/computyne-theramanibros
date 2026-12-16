'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';

export default function NavigationLink({href, currentPath, ...props}) {
  const pathname = usePathname();
  const path = pathname || currentPath;
  const inSection = typeof href === 'string' && href !== '/' && path?.startsWith(href + '/');
  const current = path === href ? 'page' : inSection ? 'location' : undefined;
  return <Link {...props} href={href} aria-current={current}/>;
}
