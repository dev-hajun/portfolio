import { site } from '../../config/site';

export function Portrait({ variant = 'hero' }: { variant?: 'hero' | 'about' }) {
  return (
    <div className={`portrait portrait--${variant}`}>
      <img src={site.profileImage} alt={`${site.name} 프로필`} />
    </div>
  );
}
