import Link from 'next/link';
import type { ComponentProps } from 'react';
type LinkProps = ComponentProps<typeof Link>;

export function Button({ className = '', ...props }: LinkProps) {
  return <Link className={`button ${className}`} {...props} />;
}
