import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

function Cart() {

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showInvoice, setShowInvoice] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);



  useEffect(() => {

    const getCart = async () => {

      const loggedInUser = localStorage.getItem("loggedInUser");

      if (!loggedInUser) {
        setLoading(false);
        return;
      }

      const user = JSON.parse(loggedInUser);

      try {

        const response = await fetch(
          `https://ecommerce-server-ugba.onrender.com/users/${user.id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch cart");
        }

        const data = await response.json();

        setCartItems(data.cart || []);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }
    };

    getCart();

  }, []);



  const increaseQuantity = async (id) => {

    const loggedInUser = localStorage.getItem("loggedInUser");

    if (!loggedInUser) {
      return;
    }

    const user = JSON.parse(loggedInUser);

    const updatedCart = cartItems.map((item) =>
      item.id === id
        ? {
          ...item,
          quantity: item.quantity + 1
        }
        : item
    );

    try {

      const response = await fetch(
        `https://ecommerce-server-ugba.onrender.com/users/${user.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            cart: updatedCart
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to increase quantity");
      }

      const updatedUser = await response.json();

      setCartItems(updatedCart);

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(updatedUser)
      );

    } catch (error) {

      console.log(error);

    }

  };



  const decreaseQuantity = async (id) => {

    const loggedInUser = localStorage.getItem("loggedInUser");

    if (!loggedInUser) {
      return;
    }

    const user = JSON.parse(loggedInUser);

    const updatedCart = cartItems.map((item) =>
      item.id === id && item.quantity > 1
        ? {
          ...item,
          quantity: item.quantity - 1
        }
        : item
    );

    try {

      const response = await fetch(
        `https://ecommerce-server-ugba.onrender.com/users/${user.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            cart: updatedCart
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update quantity");
      }

      setCartItems(updatedCart);

      const updatedUser = await response.json();

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(updatedUser)
      );

    } catch (error) {

      console.log(error);

    }

  };



  const removeItem = async (id) => {

    const loggedInUser = localStorage.getItem("loggedInUser");

    if (!loggedInUser) {
      return;
    }

    const user = JSON.parse(loggedInUser);

    const updatedCart = cartItems.filter(
      (item) => item.id !== id
    );

    try {

      const response = await fetch(
        `https://ecommerce-server-ugba.onrender.com/users/${user.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            cart: updatedCart
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to remove item");
      }

      setCartItems(updatedCart);

      const updatedUser = await response.json();

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(updatedUser)
      );

    } catch (error) {

      console.log(error);

    }

  };



  const placeOrder = async () => {

    const loggedInUser = localStorage.getItem("loggedInUser");

    if (!loggedInUser) {
      toast.info("Please login first");
      return;
    }

    if (cartItems.length === 0) {
      toast.info("Your cart is empty");
      return;
    }

    const user = JSON.parse(loggedInUser);

    const newOrder = {
      id: `ZC${Date.now()}`,
      date: new Date().toLocaleDateString("en-IN"),
      items: cartItems,
      subtotal: subtotal,
      shipping: shipping,
      total: total,
      status: "Processing"
    };

    try {

      const updatedOrders = [
        ...(user.orders || []),
        newOrder
      ];

      const response = await fetch(
        `https://ecommerce-server-ugba.onrender.com/users/${user.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            orders: updatedOrders,
            cart: []
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to place order");
      }

      const updatedUser = await response.json();

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(updatedUser)
      );

      // Invoice data save
      setPlacedOrder(newOrder);

      // Show invoice modal
      setShowInvoice(true);

      // Clear cart
      setCartItems([]);

    } catch (error) {

      console.log(error);

      toast.warning("Something went wrong while placing the order");

    }

  };



  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );


  const shipping = subtotal > 0 ? 50 : 0;

  const total = subtotal + shipping;




  return (
    <>

     
      

      <div className="cart-page">

        <div className="cart-container">


          {/* Header */}

          <div className="cart-header">

            <span className="page-badge">
              ZEE CART
            </span>

            <h1>
              Your <span>Cart</span>
            </h1>

            <p>
              Review your selected products before placing your order.
            </p>

          </div>


          {loading ? (

            <p>Loading cart...</p>

          ) : cartItems.length > 0 ? (

            <div className="cart-layout">


              {/* Cart Items */}

              <div className="cart-items-section">

                <div className="cart-items-header">

                  <h2>
                    Shopping Cart
                  </h2>

                  <span>
                    {cartItems.length} Items
                  </span>

                </div>


                {cartItems.map((item) => (

                  <div
                    className="cart-item glass"
                    key={item.id}
                  >


                    {/* Image */}

                    <div className="cart-item-image">

                      <img
                        src={item.image}
                        alt={item.title}
                      />

                    </div>


                    {/* Details */}

                    <div className="cart-item-details">

                      <span className="cart-item-category">
                        {item.category}
                      </span>

                      <h3>
                        {item.title}
                      </h3>

                      <p className="cart-item-price">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>

                    </div>


                    {/* Quantity */}

                    <div className="quantity-section">

                      <span>
                        Quantity
                      </span>

                      <div className="quantity-controls">

                        <button
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }
                        >
                          −
                        </button>

                        <strong>
                          {item.quantity}
                        </strong>

                        <button
                          onClick={() =>
                            increaseQuantity(item.id)
                          }
                        >
                          +
                        </button>

                      </div>

                    </div>


                    {/* Item Total */}

                    <div className="cart-item-total">

                      <span>
                        ₹{(
                          item.price * item.quantity
                        ).toLocaleString("en-IN")}
                      </span>

                    </div>


                    {/* Remove */}

                    <button
                      className="remove-cart-btn"
                      onClick={() =>
                        removeItem(item.id)
                      }
                    >
                      ×
                    </button>

                  </div>

                ))}

              </div>


              {/* Order Summary */}

              <div className="order-summary glass">

                <h2>
                  Order Summary
                </h2>


                <div className="summary-row">

                  <span>
                    Subtotal
                  </span>

                  <strong>
                    ₹{subtotal.toLocaleString("en-IN")}
                  </strong>

                </div>


                <div className="summary-row">

                  <span>
                    Shipping
                  </span>

                  <strong>
                    ₹{shipping}
                  </strong>

                </div>


                <div className="summary-divider"></div>


                <div className="summary-total">

                  <span>
                    Total
                  </span>

                  <strong>
                    ₹{total.toLocaleString("en-IN")}
                  </strong>

                </div>


                <button
                  className="place-order-btn"
                  onClick={placeOrder}
                >
                  Place Order
                </button>


                <p className="secure-text">
                  🔒 Secure checkout
                </p>

              </div>

            </div>

          ) : (

            /* Empty Cart */

            <div className="empty-cart glass">

              <div className="empty-cart-icon">
                🛒
              </div>

              <h2>
                Your Cart is Empty
              </h2>

              <p>
                Looks like you haven't added anything to your cart yet.
              </p>

              <button className="continue-shopping-btn">
                Continue Shopping
              </button>

            </div>

          )}


          {showInvoice && placedOrder && (

            <div className="invoice-modal-overlay">

              <div className="invoice-modal">

                {/* Header */}

                <div className="invoice-header">

                  <div>
                    <h2>ZEE CART</h2>
                    <p>Order Invoice</p>
                  </div>

                  <button
                    className="invoice-close-btn"
                    onClick={() => setShowInvoice(false)}
                  >
                    ×
                  </button>

                </div>


                {/* Order Information */}

                <div className="invoice-info">

                  <div>
                    <span>Order ID</span>
                    <strong>{placedOrder.id}</strong>
                  </div>

                  <div>
                    <span>Date</span>
                    <strong>{placedOrder.date}</strong>
                  </div>

                  <div>
                    <span>Status</span>
                    <strong>{placedOrder.status}</strong>
                  </div>

                </div>


                {/* Products */}

                <div className="invoice-products">

                  <h3>Order Details</h3>

                  {placedOrder.items.map((item) => (

                    <div
                      className="invoice-product"
                      key={item.id}
                    >

                      <div className="invoice-product-image">

                        <img
                          src={item.image}
                          alt={item.title}
                        />

                      </div>

                      <div className="invoice-product-details">

                        <h4>
                          {item.title}
                        </h4>

                        <p>
                          Quantity: {item.quantity}
                        </p>

                      </div>

                      <strong>
                        ₹{(
                          item.price * item.quantity
                        ).toLocaleString("en-IN")}
                      </strong>

                    </div>

                  ))}

                </div>


                {/* Price Summary */}

                <div className="invoice-summary">

                  <div>
                    <span>Subtotal</span>
                    <strong>
                      ₹{placedOrder.subtotal.toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <div>
                    <span>Shipping</span>
                    <strong>
                      ₹{placedOrder.shipping}
                    </strong>
                  </div>

                  <div className="invoice-total">

                    <span>Total</span>

                    <strong>
                      ₹{placedOrder.total.toLocaleString("en-IN")}
                    </strong>

                  </div>

                </div>


                {/* Footer */}

                <div className="invoice-footer">

                  <p>
                    Thank you for shopping with ZEE CART!
                  </p>

                  <button
                    onClick={() => setShowInvoice(false)}
                  >
                    Continue Shopping
                  </button>

                </div>

              </div>

            </div>

          )}

        </div>

      </div>
    </>
  )
}

export default Cart