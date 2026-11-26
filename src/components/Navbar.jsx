
import { Link, NavLink } from "react-router-dom";
import {
  Home,
  PlusCircle,
  Search,
  Moon,
  Sun,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar premium-navbar">
      <Link to="/" className="logo premium-logo" aria-label="MtaaRent home">
        <span className="premium-logo-icon">
          <Home size={23} />
        </span>

        <span>
          Mtaa<span>Rent</span>
          <small>YOUR NEXT HOME</small>
        </span>
      </Link>

      <div className="nav-links premium-nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/properties">
          <Search size={16} />
          Find a House
        </NavLink>

        <NavLink to="/add-property" className="add-button premium-list-button">
          <PlusCircle size={17} />
          List Property
        </NavLink>
      </div>

      <button
        type="button"
        className="theme-toggle premium-theme-toggle"
        onClick={toggleTheme}
        aria-label={
          theme === "light"
            ? "Switch to dark mode"
            : "Switch to light mode"
        }
        title={
          theme === "light"
            ? "Switch to dark mode"
            : "Switch to light mode"
        }
      >
        {theme === "light" ? (
          <>
            <Moon size={18} />
            <span>Dark</span>
          </>
        ) : (
          <>
            <Sun size={18} />
            <span>Light</span>
          </>
        )}
      </button>
    </nav>
  );
}

export default Navbar;
