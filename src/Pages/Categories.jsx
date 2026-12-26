import React from 'react'
import { Link } from "react-router-dom";
import { FiMonitor, FiBookOpen, FiShoppingBag, FiHome, FiArrowRight } from "react-icons/fi";

function Categories() {

  const categories = [
    {
      id: 1,
      name: "Electronics",
      description: "Mobiles, laptops, headphones and more",
      icon: <FiMonitor size={30} />,
      path: "/electronics",
      className: "electronics-category"
    },
    {
      id: 2,
      name: "Books",
      description: "Fiction, self-help, programming and more",
      icon: <FiBookOpen size={30} />,
      path: "/books",
      className: "books-category"
    },
    {
      id: 3,
      name: "Clothes",
      description: "Fashion for men and women",
      icon: <FiShoppingBag size={30} />,
      path: "/clothes",
      className: "clothes-category"
    },
    {
      id: 4,
      name: "Home Appliances",
      description: "Make your home smarter and easier",
      icon: <FiHome size={30} />,
      path: "/appliances",
      className: "appliances-category"
    }
  ];

  return (
    <>
      <div className="categories-page">

      <div className="categories-container">

        {/* Header */}

        <div className="categories-header">

          <span className="page-badge">
            ZEE CART
          </span>

          <h1>
            Explore Our <span>Categories</span>
          </h1>

          <p>
            Find everything you need in one place.
            Choose a category and start shopping.
          </p>

        </div>


        {/* Category Cards */}

        <div className="categories-grid">

          {categories.map((category) => (

            <Link
              to={category.path}
              key={category.id}
              className={`large-category-card ${category.className}`}
            >

              <div className="large-category-icon">
                {category.icon}
              </div>


              <div className="large-category-content">

                <h2>
                  {category.name}
                </h2>

                <p>
                  {category.description}
                </p>

              </div>


              <div className="category-arrow">
                <FiArrowRight size={20} />
              </div>

            </Link>

          ))}

        </div>

      </div>

    </div>
      
    </>
  )
}

export default Categories
