export function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span className={`icon ${className}`} aria-hidden="true">
      <img src={`/assets/${name}.svg`} alt="" />
    </span>
  );
}
