import React, { useState } from 'react'
import { Link } from "react-router-dom";
import { toast } from 'react-toastify';
import { FiShoppingBag, FiArrowLeft } from "react-icons/fi";
import { apiFetch } from "../api";


function Login() {

  const [loginType, setLoginType] = useState("email");
  const [loginValue, setLoginValue] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoginError("");

    if (!loginValue.trim() || !password) {
      setLoginError("Please enter your email/phone and password");
      return;
    }

    try {
      const data = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          identifier: loginValue.trim(),
          password,
        }),
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("loggedInUser", JSON.stringify(data.user));

      toast.success("Login successful");

      setTimeout(() => {
        window.location.href = "/";
      }, 1500);

    } catch (error) {
      console.log(error);

      setLoginError(
        error.message || "Something went wrong. Please try again."
      );
    }
  };

  return (
    <>
      <div className="login-page">

        <div className="login-container">

          {/* Left Section */}

          <div className="login-info">

            <span className="page-badge">
              ZEE CART
            </span>

            <h1>
              Welcome
              <span> Back!</span>
            </h1>

            <p>
              Login to continue shopping with ZEE CART.
              Discover products, manage your cart and track your orders.
            </p>

            <div className="login-feature">

              <div className="login-feature-icon">
                <FiShoppingBag size={22} />
              </div>

              <div>
                <h3>
                  Everything in one place
                </h3>

                <p>
                  Electronics, books, clothes and home appliances.
                </p>
              </div>

            </div>

          </div>


          {/* Login Card */}

          <div className="login-card glass">

            <div className="login-header">

              <h2>
                Login
              </h2>

              <p>
                Login to your ZEE CART account
              </p>

            </div>


            {/* Login Type */}

            <div className="login-type">

              <button
                type="button"
                className={loginType === "email" ? "active" : ""}
                onClick={() => setLoginType("email")}
              >
                Email
              </button>

              <button
                type="button"
                className={loginType === "phone" ? "active" : ""}
                onClick={() => setLoginType("phone")}
              >
                Phone
              </button>

            </div>


            <form onSubmit={handleLogin}>
              {loginError && (
                <p className="login-error">
                  {loginError}
                </p>
              )}

              {/* Email */}

              {loginType === "email" && (

                <div className="input-group">

                  <label>
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={loginValue}
                    onChange={(e) => setLoginValue(e.target.value)}
                  />

                </div>

              )}


              {/* Phone */}

              {loginType === "phone" && (

                <div className="input-group">

                  <label>
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={loginValue}
                    onChange={(e) => setLoginValue(e.target.value)}
                  />

                </div>

              )}




              {/* Password */}

              <div className="input-group">

                <label>
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

              </div>


              {/* Remember + Forgot */}

              <div className="login-options">

                <label className="remember-me">

                  <input type="checkbox" />

                  <span>
                    Remember me
                  </span>

                </label>

                <button
                  type="button"
                  className="forgot-btn"
                >
                  Forgot Password?
                </button>

              </div>


              {/* Login Button */}

              <button
                type="submit"
                className="login-submit-btn"
              >
                Login
              </button>

            </form>


            <div className="login-divider">
              <span>OR</span>
            </div>


            <p className="signup-text">

              Don't have an account?

              <Link style={{color:'blue'}}
                to="/register"
                className="create-account-btn"
              >
                Create Account
              </Link>

            </p>


            <Link
              to="/"
              className="back-home"
            >
              <FiArrowLeft size={16} style={{ verticalAlign: "middle", marginRight: 6 }} />
              Back to Home
            </Link>

          </div>

        </div>

      </div>


    </>
  )
}

export default Login
