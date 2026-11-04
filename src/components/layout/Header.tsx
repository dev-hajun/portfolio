'use client';

import Link from 'next/link';
import { NavLink } from '../ui/NavLink';
import { navigation, paths, site } from '../../config/site';
import { useMobileMenu } from '../../hooks/useMobileMenu';
import { MenuGlyph } from '../ui/MenuGlyph';
import { MobileMenu } from './MobileMenu';
import { BrandName } from '../ui/BrandName';

function Brand() {
  return (
    <Link className="brand" href={paths.home} aria-label={`${site.brand} 홈페이지`}>
      <BrandName />
    </Link>
  );
}

export function Header() {
  const menu = useMobileMenu();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="주 메뉴">
          {navigation.map((item) => (
            <NavLink href={item.to} key={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          className="menu-toggle"
          aria-label="메뉴 열기"
          aria-expanded={menu.isOpen}
          aria-controls="mobile-menu"
          onClick={menu.open}
        >
          <MenuGlyph expanded={menu.phase === 'opening' || menu.phase === 'open'} />
        </button>
      </div>
      <MobileMenu menu={menu} />
    </header>
  );
}
