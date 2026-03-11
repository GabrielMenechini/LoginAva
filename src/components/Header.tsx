import { NavLink } from 'react-router-dom';

export function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">Product Manager</div>
        <nav className="nav-menu">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
            data-testid="menu-products"
          >
            Produtos
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
            data-testid="menu-about"
          >
            Sobre
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

