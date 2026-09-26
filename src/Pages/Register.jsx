import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {

    e.preventDefault();

    if (!name.trim() || !email.trim() || !phone.trim() || !password) {
      toast.error("Please fill all fields");
      return;
    }

    try {

      // Check existing users
      const response = await fetch(
        "https://ecommerce-server-ugba.onrender.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const users = await response.json();

      const existingUser = users.find(
        (user) =>
          user.email === email.trim() ||
          user.phone === phone.trim()
      );

      if (existingUser) {
        toast.error("Email or phone already registered");
        return;
      }

      // Create new user
      const newUser = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password: password,
        cart: [],
        orders: []
      };

      const createResponse = await fetch(
        "https://ecommerce-server-ugba.onrender.com/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(newUser)
        }
      );

      if (!createResponse.ok) {
        throw new Error("Failed to create account");
      }

      await createResponse.json();

      toast.success("Account created successfully");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {

      console.log(error);

      toast.error(
        "Something went wrong. Please try again."
      );

    }
  };


  return (
    <div className="login-page">

      <div className="login-container">

        {/* Left Section */}

        <div className="login-info">

          <span className="page-badge">
            ZEE CART
          </span>

          <h1>
            Create
            <span> Account!</span>
          </h1>

          <p>
            Create your ZEE CART account and
            start shopping your favorite products.
          </p>

          <div className="login-feature">

            <div className="login-feature-icon">
              🛍️
            </div>

            <div>
              <h3>
                Start shopping
              </h3>

              <p>
                Manage your cart, orders and profile
                in one place.
              </p>
            </div>

          </div>

        </div>


        {/* Register Card */}

        <div className="login-card glass">

          <div className="login-header">

            <h2>
              Create Account
            </h2>

            <p>
              Create your ZEE CART account
            </p>

          </div>


          <form onSubmit={handleRegister}>

            {/* Name */}

            <div className="input-group">

              <label>
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

            </div>


            {/* Email */}

            <div className="input-group">

              <label>
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

            </div>


            {/* Phone */}

            <div className="input-group">

              <label>
                Phone Number
              </label>

              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

            </div>


            {/* Password */}

            <div className="input-group">

              <label>
                Password
              </label>

              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

            </div>


            {/* Create Account */}

            <button
              type="submit"
              className="login-submit-btn"
            >
              Create Account
            </button>

          </form>


          <div className="login-divider">
            <span>OR</span>
          </div>


          <p className="signup-text">

            Already have an account?

            <Link to="/login">
              Login
            </Link>

          </p>


          <Link
            to="/"
            className="back-home"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Register;