import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Logo from './Logo';
import './Header.css';

const NAV_ITEMS = [
  { label: 'Головна', to: '/', end: true },
  { label: 'Каталог', to: '/catalog' },
  { label: 'Кошик', to: '/cart', showBadge: true },
];

function Header() {
  const cartItems = useSelector((state) => state.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="header">
      <div className="header-inner">
        <Logo />

        <nav className="header-nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
            >
              {item.label}
              {item.showBadge && cartCount > 0 && (
                <span className="nav-cart-badge" aria-label={`Товарів у кошику: ${cartCount}`}>
                  {cartCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
