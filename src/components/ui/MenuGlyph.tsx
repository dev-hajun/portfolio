export function MenuGlyph({ expanded }: { expanded: boolean }) {
  return (
    <svg
      className={`menu-glyph ${expanded ? 'menu-glyph--expanded' : ''}`}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path className="menu-glyph-top" d="M3 6h18v2H3z" />
      <path className="menu-glyph-middle" d="M3 11h18v2H3z" />
      <path className="menu-glyph-bottom" d="M3 16h18v2H3z" />
    </svg>
  );
}
