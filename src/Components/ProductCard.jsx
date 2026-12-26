import React, { useState } from "react";
import { toast } from "react-toastify";
import { FiHeart, FiShoppingBag, FiStar } from "react-icons/fi";



function ProductCard({ product }) {

  const [cartMessage, setCartMessage] = useState("");

  const handleAddToCart = async () => {

    const loggedInUser = localStorage.getItem("loggedInUser");

    if (!loggedInUser) {
      toast.info("Please login first");
      return;
    }

    const user = JSON.parse(loggedInUser);

    try {

      // Get user
      const response = await fetch(
        `https://ecommerce-server-ugba.onrender.com/users/${user.id}`
      );

      const currentUser = await response.json();

      // Get cart
      let cart = currentUser.cart || [];

      // Check product
      const existingProduct = cart.find(
        (item) => item.id == product.id
      );

      if (existingProduct) {

        // Already exists → increase quantity
        existingProduct.quantity =
          existingProduct.quantity + 1;

      } else {

        // New product → add to cart
        cart.push({
          ...product,
          quantity: 1
        });

      }

      // Update JSON Server
      const updateResponse = await fetch(
        `https://ecommerce-server-ugba.onrender.com/users/${user.id}`,


        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            cart: cart
          })
        }

      );

      if (!updateResponse.ok) {
        throw new Error("Cart update failed");
      }

      // Get updated user
      const updatedUser = await updateResponse.json();

      setCartMessage("Added to cart!");

      setTimeout(() => {
        setCartMessage("");
      }, 1000);

      // Update localStorage
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(updatedUser)
      );



    } catch (error) {

      console.log(error);
      setCartMessage("Something went wrong");

    }
  };

  return (
    <>
      <div className="product-card">

        {/* Product Image */}

        <div className="product-image-container">

          <span className="product-badge">
            {product.badge}
          </span>

          <button className="wishlist-btn" type="button" aria-label="Wishlist">
            <FiHeart size={18} />
          </button>

          <img
            src={product.image}
            alt={product.title}
            className="product-image"
          />

        </div>


        {/* Rating */}

        <div className="product-rating">

          <span className="stars">
            <FiStar size={14} fill="currentColor" />
            <FiStar size={14} fill="currentColor" />
            <FiStar size={14} fill="currentColor" />
            <FiStar size={14} fill="currentColor" />
            <FiStar size={14} fill="currentColor" />
          </span>

          <span>
            {product.rating}
          </span>

          <span className="review-count">
            ({product.reviews})
          </span>

        </div>


        {/* Product Name */}

        <h3 className="product-title">
          {product.title}
        </h3>


        {/* Price */}

        <div className="product-price">

          <span className="current-price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <span className="old-price">
            ₹{product.oldPrice.toLocaleString("en-IN")}
          </span>

          <span className="discount">
            -{product.discount}%
          </span>

        </div>


        {/* Add Cart */}

        <button className="add-cart-btn" type="button" onClick={handleAddToCart}>
          <FiShoppingBag size={16} />
          <span>Add to Cart</span>
        </button>
        {cartMessage && (
          <p className="cart-message">
            {cartMessage}
          </p>
        )}

      </div>

    </>
  )
}

export default ProductCard
