import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  ShoppingCart,
  Heart,
  PackageCheck,
  User,
  LogIn,
  Menu,
  X
} from "lucide-react";
import logo from "../../assets/NovaMartLogo.png";
import "../../styles/navBar.css";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav>
      <div className="nav-container">

        {/* Logo */}
        <div className="nav-logo">
          <img src={logo} alt="NovaMart Logo" className="logo-image" />
        </div>

        {/* Search */}
        <div className="searchBar">
          <input
            type="text"
            placeholder="Search products..."
            className="search-input"
          />
          <button className="search-button">Search</button>
        </div>

        {/* Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Nav Links */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li>
            <NavLink to="/categories" onClick={() => setMenuOpen(false)}>
              <LayoutGrid size={18} />
              <span>Categories</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
              <ShoppingCart size={18} />
              <span>Cart</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/wishlist" onClick={() => setMenuOpen(false)}>
              <Heart size={18} />
              <span>Wishlist</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/orders" onClick={() => setMenuOpen(false)}>
              <PackageCheck size={18} />
              <span>Orders</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/profile" onClick={() => setMenuOpen(false)}>
              <User size={18} />
              <span>Profile</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/login" onClick={() => setMenuOpen(false)}>
              <LogIn size={18} />
              <span>Login</span>
            </NavLink>
          </li>
        </ul>

      </div>
    </nav>
  );
}
