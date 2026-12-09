import { useState } from 'react'
import { Link } from "react-router-dom";




function Navbar({ searchText, setSearchText }) {

  const [mobileMenu, setMobileMenu] = useState(false);
  const [isLoggedIn] = useState(() => Boolean(localStorage.getItem("loggedInUser")));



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

            <Link to="/" className="nav-link active">
              Home
            </Link>


            {/* Electronics */}

            <div className="nav-dropdown">

              <button className="dropdown-button">
                Electronics
                <span>⌄</span>
              </button>

              <div className="dropdown-menu">

                <Link to="/electronics">
                  All Electronics
                </Link>

                <Link to="/electronics">
                  Mobiles
                </Link>

                <Link to="/electronics">
                  Laptops
                </Link>

                <Link to="/electronics">
                  Headphones
                </Link>

              </div>

            </div>


            {/* Books */}

            <div className="nav-dropdown">

              <button className="dropdown-button">
                Books
                <span>⌄</span>
              </button>

              <div className="dropdown-menu">

                <Link to="/books">
                  All Books
                </Link>

                <Link to="/books">
                  Fiction
                </Link>

                <Link to="/books">
                  Self Help
                </Link>

                <Link to="/books">
                  Programming
                </Link>

              </div>

            </div>


            {/* Clothes */}

            <div className="nav-dropdown">

              <button className="dropdown-button">
                Clothes
                <span>⌄</span>
              </button>

              <div className="dropdown-menu">

                <Link to="/clothes">
                  All Clothes
                </Link>

                <Link to="/clothes">
                  Men's
                </Link>

                <Link to="/clothes">
                  Women's
                </Link>

                <Link to="/clothes">
                  Shoes
                </Link>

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

            {/* Search */}

            <div className="navbar-search">

              <input
                type="text"
                placeholder="Search products..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />

              <button className="nav-icon-button" >
                🔍
              </button>

            </div>

            <Link to="/orders">
              Orders
            </Link>


            {/* Cart */}

            <Link to="/cart" className="nav-icon-button cart-button">
              🛒
            </Link>


            {/* Profile */}

            <Link to="/profile" className="profile-link">

              <span className="profile-icon">
                👤
              </span>

              <span>
                Profile
              </span>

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
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            ☰
          </button>

        </div>


        {/* Mobile Navigation */}

        {mobileMenu && (

          <div className="mobile-nav">

            <div className="mobile-search">
              <input
                type="text"
                placeholder="Search products..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              <span>🔍</span>
            </div>

            <Link
              to="/"
              onClick={() => setMobileMenu(false)}
            >
              Home
            </Link>

            <Link
              to="/electronics"
              onClick={() => setMobileMenu(false)}
            >
              Electronics
            </Link>

            <Link
              to="/books"
              onClick={() => setMobileMenu(false)}
            >
              Books
            </Link>

            <Link
              to="/clothes"
              onClick={() => setMobileMenu(false)}
            >
              Clothes
            </Link>

            <Link
              to="/appliances"
              onClick={() => setMobileMenu(false)}
            >
              Home Appliances
            </Link>

            <Link
              to="/about"
              onClick={() => setMobileMenu(false)}
            >
              About Us
            </Link>

            <Link
              to="/cart"
              onClick={() => setMobileMenu(false)}
            >
              Cart
            </Link>

            <Link
              to="/orders"
              onClick={() => setMobileMenu(false)}
            >
              Orders
            </Link>

            <Link
              to="/profile"
              onClick={() => setMobileMenu(false)}
            >
              Profile
            </Link>

            {!isLoggedIn && (
              <Link
                to="/login"
                onClick={() => setMobileMenu(false)}
              >
                Login
              </Link>
            )}

          </div>

        )}

      </nav>

    </>
  )
}

export default Navbar
