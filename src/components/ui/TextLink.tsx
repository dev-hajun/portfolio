import { Link, type LinkProps } from 'react-router-dom';
import { Icon } from './Icon';

export function TextLink({ children, className = '', ...props }: LinkProps) {
  return (
    <Link className={`text-link ${className}`} {...props}>
      <span>{children}</span>
      <Icon name="arrow-forward" />
    </Link>
  );
}
