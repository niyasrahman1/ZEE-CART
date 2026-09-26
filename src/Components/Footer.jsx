import React from 'react'
import { Link } from "react-router-dom";

function Footer() {


  return (
    <>
      <footer className="footer">

        <div className="footer-container">

          {/* Company */}

          <div className="footer-column footer-company">

            <h2>
              ZEE<span>CART</span>
            </h2>

            <p>
              Better products, brighter life.
              Shop electronics, books, clothes
              and more — all in one place.
            </p>

          </div>


          {/* Quick Links */}

          <div className="footer-column">

            <h3>
              Quick Links
            </h3>

            <Link to="/">
              Home
            </Link>

            <Link to="/about">
              About Us
            </Link>

            <Link to="/cart">
              Cart
            </Link>

            <Link to="/orders">
              Orders
            </Link>

          </div>


          {/* Categories */}

          <div className="footer-column">

            <h3>
              Categories
            </h3>

            <Link to="/electronics">
              Electronics
            </Link>

            <Link to="/books">
              Books
            </Link>

            <Link to="/clothes">
              Clothes
            </Link>

            <Link to="/appliances">
              Home Appliances
            </Link>

          </div>


          {/* Customer */}

          <div className="footer-column">

            <h3>
              Customer Support
            </h3>

            <p>
              Help Center
            </p>

            <p>
              Shipping & Delivery
            </p>

            <p>
              Returns
            </p>

            <p>
              Contact Us
            </p>

          </div>

        </div>


        <div className="footer-bottom">

          <p>
            © 2026 ZEE CART. All rights reserved.
          </p>

          <p>
            Learn. Shop. Enjoy.
          </p>

        </div>

      </footer>
    </>
  )
}

export default Footer
