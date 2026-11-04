import { site } from '../../config/site';

export function BrandName() {
  return (
    <span>
      {site.brand.split(/(\.)/).map((part, index) =>
        part === '.' ? (
          <span className="brand-accent" key={index}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </span>
  );
}
