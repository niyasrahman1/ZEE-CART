import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiMenu,
  FiX,
  FiChevronDown,
  FiHome,
  FiHeart,
  FiSettings,
} from "react-icons/fi";

function Navbar({ searchText, setSearchText }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isLoggedIn] = useState(() => Boolean(localStorage.getItem("loggedInUser")));
  const location = useLocation();

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <span>
              ZEE<span>CART</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="desktop-nav">
            <Link
              to="/"
              className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
            >
              Home
            </Link>

            {/* Electronics */}
            <div className="nav-dropdown">
              <button className="dropdown-button" type="button">
                Electronics
                <FiChevronDown size={15} />
              </button>
              <div className="dropdown-menu">
                <Link to="/electronics">All Electronics</Link>
                <Link to="/electronics">Mobiles</Link>
                <Link to="/electronics">Laptops</Link>
                <Link to="/electronics">Headphones</Link>
              </div>
            </div>

            {/* Books */}
            <div className="nav-dropdown">
              <button className="dropdown-button" type="button">
                Books
                <FiChevronDown size={15} />
              </button>
              <div className="dropdown-menu">
                <Link to="/books">All Books</Link>
                <Link to="/books">Fiction</Link>
                <Link to="/books">Self Help</Link>
                <Link to="/books">Programming</Link>
              </div>
            </div>

            {/* Clothes */}
            <div className="nav-dropdown">
              <button className="dropdown-button" type="button">
                Clothes
                <FiChevronDown size={15} />
              </button>
              <div className="dropdown-menu">
                <Link to="/clothes">All Clothes</Link>
                <Link to="/clothes">Men's</Link>
                <Link to="/clothes">Women's</Link>
                <Link to="/clothes">Shoes</Link>
              </div>
            </div>
          </div>

          {/* Right Navigation */}
          <div className="navbar-right">
            <Link to="/about" className="nav-link about-link">
              About Us
            </Link>

            <div className="nav-divider"></div>

            {/* Search */}
            <div className="navbar-search">
              <input
                type="text"
                placeholder="Search products..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              <button className="nav-icon-button" type="button" aria-label="Search">
                <FiSearch size={17} />
              </button>
            </div>

            <Link to="/orders">Orders</Link>

            {/* Cart */}
            <Link to="/cart" className="nav-icon-button cart-button" aria-label="Cart">
              <FiShoppingBag size={18} />
            </Link>

            {/* Profile */}
            <Link to="/profile" className="profile-link">
              <span className="profile-icon">
                <FiUser size={18} />
              </span>
              <span>Profile</span>
            </Link>

            {/* Login */}
            {!isLoggedIn && (
              <Link to="/login" className="login-button">
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-button"
            type="button"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle Menu"
          >
            {mobileMenu ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenu && (
          <>
            <div
              className="mobile-nav-backdrop"
              onClick={() => setMobileMenu(false)}
              aria-hidden="true"
            />
            <div className="mobile-nav">
            <div className="mobile-search">
              <input
                type="text"
                placeholder="Search products..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              <FiSearch size={17} />
            </div>

            <Link to="/" onClick={() => setMobileMenu(false)}>
              Home
            </Link>
            <Link to="/electronics" onClick={() => setMobileMenu(false)}>
              Electronics
            </Link>
            <Link to="/books" onClick={() => setMobileMenu(false)}>
              Books
            </Link>
            <Link to="/clothes" onClick={() => setMobileMenu(false)}>
              Clothes
            </Link>
            <Link to="/appliances" onClick={() => setMobileMenu(false)}>
              Home Appliances
            </Link>
            <Link to="/about" onClick={() => setMobileMenu(false)}>
              About Us
            </Link>
            <Link to="/cart" onClick={() => setMobileMenu(false)}>
              Cart
            </Link>
            <Link to="/orders" onClick={() => setMobileMenu(false)}>
              Orders
            </Link>
            <Link to="/profile" onClick={() => setMobileMenu(false)}>
              Profile
            </Link>
            {!isLoggedIn && (
              <Link to="/login" onClick={() => setMobileMenu(false)}>
                Login
              </Link>
            )}
            </div>
          </>
        )}
      </nav>

      {/* Mobile Floating Bottom Dock (Exact Reference Design) */}
      <div className="mobile-dock" aria-label="Mobile Navigation">
        <Link to="/" className="mobile-dock-primary" aria-label="Catalog Home">
          <FiHome />
        </Link>
        <div className="mobile-dock-pill">
          <Link
            to="/categories"
            className={`mobile-dock-item ${
              location.pathname === "/categories" ? "active" : ""
            }`}
            aria-label="Categories"
          >
            <FiHeart />
          </Link>
          <Link
            to="/cart"
            className={`mobile-dock-item ${
              location.pathname === "/cart" ? "active" : ""
            }`}
            aria-label="Cart"
          >
            <FiShoppingBag />
          </Link>
          <Link
            to="/profile"
            className={`mobile-dock-item ${
              location.pathname === "/profile" ? "active" : ""
            }`}
            aria-label="Profile Settings"
          >
            <FiSettings />
          </Link>
        </div>
      </div>
    </>
  );
}

export default Navbar;
