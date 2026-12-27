import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { business } from "../config/business";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="topline">
        <div className="container topline-inner">
          <span>{business.secondarySlogan}</span>
          <a href={business.phoneLink}>
            <Phone size={14} aria-hidden="true" /> {business.phone}
          </a>
        </div>
      </div>
      <div className="container nav-row">
        <Link
          to="/"
          className="brand"
          aria-label={`${business.name} home`}
          onClick={closeMenu}
        >
          <img src="./images/logo.jpeg" alt="" />
          <span className="brand-copy">
            <strong>MYJISTE</strong>
            <small>ENTERPRISE</small>
          </span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav
          id="primary-navigation"
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {label}
            </NavLink>
          ))}
          <a className="button button-primary nav-call" href={business.phoneLink}>
            <Phone size={16} aria-hidden="true" /> Call now
          </a>
        </nav>
      </div>
    </header>
  );
}
