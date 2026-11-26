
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
    <nav className="navbar">
      {/* Logo */}
      <Link to="/" className="logo" aria-label="MtaaRent home">
        <Home size={24} />
        <span>MtaaRent</span>
      </Link>

      {/* Navigation links */}
      <div className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <Home size={16} />
          Home
        </NavLink>

        <NavLink
          to="/properties"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <Search size={16} />
          Find a House
        </NavLink>

        <NavLink
          to="/add-property"
          className={({ isActive }) =>
            `add-button ${isActive ? "active" : ""}`
          }
        >
          <PlusCircle size={16} />
          List Property
        </NavLink>
      </div>

      {/* Dark / Light mode toggle */}
      <button
        type="button"
        className="theme-toggle"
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
            <Moon size={19} />
            <span>Dark Mode</span>
          </>
        ) : (
          <>
            <Sun size={19} />
            <span>Light Mode</span>
          </>
        )}
      </button>
    </nav>
  );
}

export default Navbar;
