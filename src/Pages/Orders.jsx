import React, { useEffect, useState } from 'react'


function Orders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {

    const getOrders = async () => {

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
          throw new Error("Failed to fetch user data");
        }

        const data = await response.json();

        setOrders(data.orders || []);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

    getOrders();

  }, []);



  return (
    <>
      <div className="orders-page">

        <div className="orders-container">

          {/* Header */}

          <div className="orders-header">

            <span className="page-badge">
              ZEE CART
            </span>

            <h1>
              My <span>Orders</span>
            </h1>

            <p>
              Track your orders and view your purchase details.
            </p>

          </div>


          {loading && (
            <p>Loading orders...</p>
          )}


          {/* Orders */}

          <div className="orders-list">

            {orders.map((order) => (

              <div
                className="order-card glass"
                key={order.id}
              >

                {/* Order Header */}

                <div className="order-card-header">

                  <div>

                    <span className="order-label">
                      ORDER ID
                    </span>

                    <h3>
                      #{order.id}
                    </h3>

                  </div>


                  <span
                    className={`order-status ${
                      order.status === "Delivered"
                        ? "delivered"
                        : "processing"
                    }`}
                  >
                    {order.status}
                  </span>

                </div>


                {/* Order Date */}

                <div className="order-date">
                  Ordered on {order.date}
                </div>


                {/* Products */}

                <div className="order-products">

                  {(order.items || []).map((product, index) => (

                    <div
                      className="order-product"
                      key={index}
                    >

                      <div>

                        <h4>
                          {product.title}
                        </h4>

                        <span>
                          Quantity: {product.quantity}
                        </span>

                      </div>

                      <strong>
                        ₹{(
                          product.price *
                          product.quantity
                        ).toLocaleString("en-IN")}
                      </strong>

                    </div>

                  ))}

                </div>


                {/* Bottom */}

                <div className="order-card-bottom">

                  <div>

                    <span>
                      Total Amount
                    </span>

                    <strong>
                      ₹{order.total.toLocaleString("en-IN")}
                    </strong>

                  </div>


                  <button
                    className="view-invoice-btn"
                    onClick={() => setSelectedOrder(order)}
                  >
                    View Invoice
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>


        {/* Invoice Modal */}

        {selectedOrder && (

          <div className="invoice-overlay">

            <div className="invoice-modal">

              {/* Modal Header */}

              <div className="invoice-header">

                <div>

                  <span className="invoice-logo">
                    ZEE CART
                  </span>

                  <h2>
                    Invoice
                  </h2>

                </div>

                <button
                  className="invoice-close"
                  onClick={() =>
                    setSelectedOrder(null)
                  }
                >
                  ×
                </button>

              </div>


              {/* Invoice Details */}

              <div className="invoice-details">

                <div>
                  <span>Order ID</span>

                  <strong>
                    #{selectedOrder.id}
                  </strong>
                </div>

                <div>
                  <span>Date</span>

                  <strong>
                    {selectedOrder.date}
                  </strong>
                </div>

                <div>
                  <span>Status</span>

                  <strong>
                    {selectedOrder.status}
                  </strong>
                </div>

              </div>


              {/* Invoice Products */}

              <div className="invoice-products">

                <div className="invoice-table-header">

                  <span>
                    Product
                  </span>

                  <span>
                    Amount
                  </span>

                </div>


                {(selectedOrder.items || []).map(
                  (product, index) => (

                    <div
                      className="invoice-product-row"
                      key={index}
                    >

                      <div>

                        <strong>
                          {product.title}
                        </strong>

                        <span>
                          Qty: {product.quantity}
                        </span>

                      </div>

                      <strong>
                        ₹{(
                          product.price *
                          product.quantity
                        ).toLocaleString("en-IN")}
                      </strong>

                    </div>

                  )
                )}

              </div>


              {/* Invoice Total */}

              <div className="invoice-total">

                <span>
                  Total Amount
                </span>

                <strong>
                  ₹{selectedOrder.total.toLocaleString("en-IN")}
                </strong>

              </div>


              {/* Payment */}

              <button className="pay-now-btn">
                Pay Now
              </button>

              <p className="invoice-note">
                🔒 Secure payment powered by ZEE CART
              </p>

            </div>

          </div>

        )}

      </div>

    </>
  )
}

export default Orders