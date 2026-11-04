'use client';

import { NavLink } from '../ui/NavLink';
import { navigation, site } from '../../config/site';
import type { useMobileMenu } from '../../hooks/useMobileMenu';
import { Icon } from '../ui/Icon';
import { MenuGlyph } from '../ui/MenuGlyph';
import { BrandName } from '../ui/BrandName';

export function MobileMenu({ menu }: { menu: ReturnType<typeof useMobileMenu> }) {
  return (
    <dialog
      id="mobile-menu"
      className="mobile-menu"
      ref={menu.dialog}
      data-state={menu.phase}
      aria-label="모바일 메뉴"
      onClose={() => {
        if (!menu.dialog.current?.open) menu.finishClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        menu.close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) menu.close();
      }}
    >
      <div className="mobile-menu-inner">
        <div className="mobile-menu-top">
          <span className="brand">
            <BrandName />
          </span>
          <button
            type="button"
            className="menu-toggle"
            aria-label="메뉴 닫기"
            autoFocus
            onClick={menu.close}
          >
            <MenuGlyph expanded={menu.phase === 'opening' || menu.phase === 'open'} />
          </button>
        </div>
        <nav aria-label="모바일 주 메뉴" inert={menu.phase === 'closing'}>
          {navigation.map((item, index) => (
            <NavLink
              href={item.to}
              key={item.to}
              onClick={menu.close}
              style={{ animationDelay: `${80 + index * 40}ms` }}
            >
              {item.label}
              <Icon name="arrow-forward" />
            </NavLink>
          ))}
        </nav>
        <p className="mobile-menu-copyright">{site.copyright}</p>
      </div>
    </dialog>
  );
}
