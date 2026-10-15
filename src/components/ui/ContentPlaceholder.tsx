export function ContentPlaceholder() {
  return (
    <div className="container content-placeholder" role="status" aria-label="콘텐츠 준비 중">
      <div className="content-placeholder-heading" aria-hidden="true">
        <span className="placeholder-line placeholder-line--short" />
        <span className="placeholder-line placeholder-line--title" />
        <span className="placeholder-line placeholder-line--description" />
      </div>
      <div className="content-placeholder-grid" aria-hidden="true">
        <span className="placeholder-card" />
        <span className="placeholder-card" />
        <span className="placeholder-card" />
      </div>
    </div>
  );
}
