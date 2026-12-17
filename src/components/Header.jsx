
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">

      <Link to="/" className="logo">
        <span className="logo-icon">✈</span>
        <span>LetsDoYatra</span>
      </Link>

      <nav className="navbar">

        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/destinations">
          Destinations
        </NavLink>

        <NavLink to="/packages">
          Packages
        </NavLink>

        <NavLink to="/favorites">
          Favorites
        </NavLink>

        <NavLink to="/about">
          About
        </NavLink>

        <NavLink to="/contact">
          Contact
        </NavLink>

      </nav>

    </header>
  );
}

export default Header;
