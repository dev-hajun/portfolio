'use client';

import { site, type SocialAction } from '../../config/site';
import { useClipboard } from '../../hooks/useClipboard';
import { Icon } from '../ui/Icon';
import { Toast } from '../ui/Toast';

export function SocialLinks() {
  const { copy, notice } = useClipboard();
  const actions: SocialAction[] = site.footer.socials;
  return (
    <>
      <ul className="footer-socials">
        {actions.map((action) => (
          <li key={action.label}>
            {action.copyText !== undefined ? (
              <button
                type="button"
                aria-label={`${action.label} 사용자명 ${action.copyText} 복사`}
                title={`${action.label}: ${action.copyText} 복사`}
                onClick={() => {
                  void copy(action.copyText);
                }}
              >
                <Icon name={action.icon} />
              </button>
            ) : (
              <a
                href={action.href}
                aria-label={action.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name={action.icon} />
              </a>
            )}
          </li>
        ))}
      </ul>
      <Toast notice={notice} />
    </>
  );
}
