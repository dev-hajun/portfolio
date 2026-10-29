import { Link, NavLink } from 'react-router-dom';
import { navigation, paths, site } from '../../config/site';
import { useMobileMenu } from '../../hooks/useMobileMenu';
import { MenuGlyph } from '../ui/MenuGlyph';
import { MobileMenu } from './MobileMenu';

function Brand() {
  return (
    <Link className="brand" to={paths.home} aria-label={`${site.brand} 홈페이지`}>
      {site.brand}
      <img src="/assets/brand-dot.svg" alt="" />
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
            <NavLink to={item.to} key={item.to}>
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
