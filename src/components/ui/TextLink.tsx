import Link from 'next/link';
import type { ComponentProps } from 'react';
import { Icon } from './Icon';

type LinkProps = ComponentProps<typeof Link>;

export function TextLink({ children, className = '', ...props }: LinkProps) {
  return (
    <Link className={`text-link ${className}`} {...props}>
      <span>{children}</span>
      <Icon name="arrow-forward" />
    </Link>
  );
}
