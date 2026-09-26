import React, { useEffect, useState } from 'react'

import { Link } from "react-router-dom";
import ProductCard from "../Components/ProductCard";




function Home({ searchText }) {

  console.log("Search value:", searchText);
  
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://ecommerce-server-ugba.onrender.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const filteredProducts = products.filter((product) =>
    (product.title || "")
      .toLowerCase()
      .includes((searchText || "").toLowerCase())
  );


  return (
    <>
      <div className="home-page">


        {/* =========================
          HERO
      ========================= */}

        <section className="hero">

          <div className="hero-content">

            <span className="welcome-badge">
              Welcome to ZEE<span>CART</span>
            </span>


            <h1>

              Better Products

              <br />

              <span>
                Brighter Life
              </span>

            </h1>


            <p>

              Shop the best electronics,
              books, clothes and more —

              <br />

              all in one place.

            </p>


            <Link
              to="/categories"
              className="primary-btn hero-btn"
            >
              Shop Now
              <span>→</span>
            </Link>

          </div>


          {/* Hero Image */}

          <div className="hero-image">

            <img
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200"
              alt="ZEE CART products"
            />

          </div>


          {/* Slider Dots */}

          <div className="hero-dots">

            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>

          </div>

        </section>


        {/* =========================
          CATEGORIES
      ========================= */}

        <section className="category-section">

          <div className="category-card">

            <div className="category-image">
              💻
            </div>

            <div>
              <h3>
                Electronics
              </h3>

              <p>
                Latest gadgets & more
              </p>
            </div>

            <Link to="/electronics">
              →
            </Link>

          </div>


          <div className="category-card">

            <div className="category-image books">
              📚
            </div>

            <div>
              <h3>
                Books
              </h3>

              <p>
                Read. Learn. Grow.
              </p>
            </div>

            <Link to="/books">
              →
            </Link>

          </div>


          <div className="category-card">

            <div className="category-image clothes">
              👕
            </div>

            <div>
              <h3>
                Clothes
              </h3>

              <p>
                Style for every you
              </p>
            </div>

            <Link to="/clothes">
              →
            </Link>

          </div>


          <div className="category-card">

            <div className="category-image appliances">
              🏠
            </div>

            <div>
              <h3>
                Home Appliances
              </h3>

              <p>
                Make life easier
              </p>
            </div>

            <Link to="/appliances">
              →
            </Link>

          </div>

        </section>


        {/* =========================
          FEATURED PRODUCTS
      ========================= */}

        <section className="featured-section">

          <div className="section-heading">

            <div>

              <h2>
                Featured Products
              </h2>

              <div className="heading-subtitle">

                <span></span>

                <p>
                  Handpicked for you
                </p>

              </div>

            </div>


            <Link
              to="/categories"
              className="view-all-btn"
            >
              View All →
            </Link>

          </div>


          <div className="products-grid">

            {filteredProducts.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>

        </section>



      </div>

    </>
  )
}

export default Home
