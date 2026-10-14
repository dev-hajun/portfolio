import { Link, type LinkProps } from 'react-router-dom';

export function Button({ className = '', ...props }: LinkProps) {
  return <Link className={`button ${className}`} {...props} />;
}
