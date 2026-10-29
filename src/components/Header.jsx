import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <span className="brand-mark" aria-hidden="true">М</span>
        <div>
          <p className="eyebrow">Учебная витрина</p>
          <strong className="brand-name">Малая витрина</strong>
        </div>
        <nav className="site-nav" aria-label="Основная навигация">
          <NavLink to="/" end>Каталог</NavLink>
        </nav>
      </div>
    </header>
  );
}
