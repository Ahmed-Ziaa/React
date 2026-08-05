import React, { useContext } from "react";
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

import {
  FiShoppingBag,
  FiUser,
  FiSearch,
  FiMenu,
} from "react-icons/fi";

import "./Header.css";
import { CartContext } from "../contexts/CartContext";

const Header = (props) => {

  // ==========================
  // Dummy Login Data
  // ==========================
  const isLoggedIn = true;

  const user = {
    name: "Ali Khan",
  };

  const handleLogout = () => {
    alert("Logout Successfully");
  };

  const { cartItems } = useContext(CartContext)
  const count = cartItems ? cartItems.length : 0

  return (
    <>
      {/* TOP HEADER */}

      <div className="top-header">

        <div className="top-left">
          <span>Free Shipping Worldwide 🌍</span>
        </div>

        <div className="top-right">

          <a href="/">
            <FaFacebookF />
          </a>

          <a href="/">
            <FaInstagram />
          </a>

          <a href="/">
            <FaWhatsapp />
          </a>

        </div>

      </div>

      {/* MAIN NAVBAR */}

      <nav className="main-navbar navbar navbar-expand-lg">

        <div className="container-fluid">

          {/* LOGO */}

          <Link className="navbar-brand logo" to="/">
            {props.title}
          </Link>

          {/* MOBILE BUTTON */}

          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
          >
            <FiMenu />
          </button>

          {/* NAVBAR */}

          <div
            className="collapse navbar-collapse"
            id="navbarContent"
          >

            {/* MENU */}

            <ul className="navbar-nav mx-auto">

              <li className="nav-item">
                <Link className="nav-link active" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/shop">
                  Shop
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/contact">
                  Contact
                </Link>
              </li>

            </ul>

            {/* RIGHT SIDE */}

            <div className="nav-right">

              {/* SEARCH */}

              <div className="search-box">

                <FiSearch />

                <input
                  type="text"
                  placeholder="Search products..."
                />

              </div>

              {/* LOGIN / PROFILE */}

              {isLoggedIn ? (

                <div className="dropdown">

                  <button
                    className="btn profile-btn dropdown-toggle"
                    type="button"
                    data-bs-toggle="dropdown"
                  >

                    <FiUser />

                    <span>{user.name}</span>

                  </button>

                  <ul className="dropdown-menu dropdown-menu-end">


                    <li>

                      <Link
                        className="dropdown-item"
                        to="/orders"
                      >
                        My Orders
                      </Link>

                    </li>

                    <li>
                      <hr className="dropdown-divider" />
                    </li>

                    <li>

                      <button
                        className="dropdown-item logout-btn"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>

                    </li>

                  </ul>

                </div>

              ) : (

                <>

                  <Link
                    to="/login"
                    className="login-btn"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="register-btn"
                  >
                    Register
                  </Link>

                </>

              )}

              {/* CART */}

              <Link
                to="/cart"
                className="icon-circle cart-icon"
              >

                <FiShoppingBag />

                <span className="cart-count">
                  {count}
                </span>

              </Link>

            </div>

          </div>

        </div>

      </nav>

    </>
  );
};

export default Header;