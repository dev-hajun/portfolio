import { site } from '../../config/site';

export function Portrait({ variant = 'hero' }: { variant?: 'hero' | 'about' }) {
  return (
    <div className={`portrait portrait--${variant}`}>
      <img
        src={site.profileImage ?? `/assets/profile-${variant}.svg`}
        alt={site.profileImage ? `${site.name} 프로필` : ''}
      />
    </div>
  );
}
