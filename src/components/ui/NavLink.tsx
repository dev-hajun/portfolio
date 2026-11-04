'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps } from 'react';

export function NavLink({ href, className = '', ...props }: ComponentProps<typeof Link>) {
  const pathname = usePathname();
  const target = typeof href === 'string' ? href.replace(/\/$/, '') : href.pathname;
  const current = pathname.replace(/\/$/, '');
  const active = Boolean(target && (current === target || current.startsWith(`${target}/`)));
  return (
    <Link
      href={href}
      className={`${className}${active ? ' active' : ''}`}
      aria-current={active ? 'page' : undefined}
      {...props}
    />
  );
}
