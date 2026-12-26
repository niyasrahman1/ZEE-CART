import React from 'react'
import { FiTarget, FiZap, FiHeart, FiShoppingBag } from "react-icons/fi";

function About() {
  const values = [
    {
      id: 1,
      icon: <FiTarget size={26} />,
      title: "Our Mission",
      description:
        "To make quality products easily accessible while providing a simple and enjoyable shopping experience."
    },
    {
      id: 2,
      icon: <FiZap size={26} />,
      title: "Our Vision",
      description:
        "To build a trusted online shopping platform where customers can discover products they love."
    },
    {
      id: 3,
      icon: <FiHeart size={26} />,
      title: "Our Values",
      description:
        "Customer satisfaction, quality products, transparency and continuous improvement are at the heart of ZEE CART."
    }
  ];



  return (
    <>
    <div className="about-page">

      {/* Hero */}

      <section className="about-hero">

        <span className="page-badge">ABOUT ZEE CART</span>

        <h1>
          Shopping Made
          <span> Simple & Better</span>
        </h1>

        <p>
          ZEE CART is an online shopping platform created to bring
          different categories of products together in one convenient place.
        </p>

      </section>


      {/* Company Introduction */}

      <section className="about-introduction">

        <div className="about-intro-content">

          <span className="small-heading">
            WHO WE ARE
          </span>

          <h2>
            Welcome to <span>ZEE CART</span>
          </h2>

          <p>
            ZEE CART is designed to provide a modern and convenient
            shopping experience. From electronics and books to clothes
            and home appliances, customers can explore different
            products from one platform.
          </p>

          <p>
            Our goal is to keep online shopping simple, transparent
            and enjoyable for everyone.
          </p>

        </div>


        <div className="about-intro-card glass">

          <div className="about-big-icon">
            <FiShoppingBag size={42} />
          </div>

          <h3>
            Everything You Need
          </h3>

          <p>
            Discover products across multiple categories in one place.
          </p>

        </div>

      </section>


      {/* Values */}

      <section className="about-values">

        <div className="section-heading">

          <span className="page-badge">
            WHAT WE STAND FOR
          </span>

          <h2>
            Our <span>Purpose</span>
          </h2>

          <p>
            The principles behind the ZEE CART experience.
          </p>

        </div>


        <div className="values-grid">

          {values.map((value) => (

            <div
              className="value-card glass"
              key={value.id}
            >

              <div className="value-icon">
                {value.icon}
              </div>

              <h3>
                {value.title}
              </h3>

              <p>
                {value.description}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* Stats */}

      <section className="about-stats">

        <div className="stat-card glass">
          <h3>4+</h3>
          <p>Product Categories</p>
        </div>

        <div className="stat-card glass">
          <h3>100+</h3>
          <p>Products</p>
        </div>

        <div className="stat-card glass">
          <h3>24/7</h3>
          <p>Shopping Access</p>
        </div>

        <div className="stat-card glass">
          <h3>100%</h3>
          <p>Customer Focus</p>
        </div>

      </section>

    </div>
      
    </>
  )
}

export default About
