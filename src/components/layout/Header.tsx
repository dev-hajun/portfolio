import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { navigation, paths, site } from '../../config/site';
import { Icon } from '../ui/Icon';

function Brand() {
  return (
    <Link className="brand" to={paths.home} aria-label={`${site.brand} 홈페이지`}>
      {site.brand}
      <img src="/assets/brand-dot.svg" alt="" />
    </Link>
  );
}

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) {
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
  const close = () => dialog.current?.close();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="주 메뉴">
          {navigation.map((item) => (
            <NavLink to={item.to} key={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          className="menu-toggle"
          aria-label="메뉴 열기"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => {
            dialog.current?.showModal();
            setOpen(true);
          }}
        >
          <Icon name="menu" />
        </button>
      </div>
      <dialog
        id="mobile-menu"
        className="mobile-menu"
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            close();
          }
        }}
      >
        <div className="mobile-menu-inner">
          <div className="mobile-menu-top">
            <span className="brand">
              {site.brand}
              <img src="/assets/brand-dot.svg" alt="" />
            </span>
            <button
              type="button"
              className="menu-toggle"
              aria-label="메뉴 닫기"
              autoFocus
              onClick={close}
            >
              <span className="close-icon" aria-hidden="true">
                ×
              </span>
            </button>
          </div>
          <nav aria-label="모바일 주 메뉴">
            {navigation.map((item) => (
              <NavLink to={item.to} key={item.to} onClick={close}>
                {item.label}
                <Icon name="arrow-forward" />
              </NavLink>
            ))}
          </nav>
          <p className="mobile-menu-copyright">{site.copyright}</p>
        </div>
      </dialog>
    </header>
  );
}
