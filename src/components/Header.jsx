import { Link } from "react-router-dom";
import React from "react";
import { FaFacebook } from "react-icons/fa";

const Header = (props) => {
  return (
    <>
      {/* Topbar */}
      <div className="topbar py-2 px-3 d-flex justify-content-between align-items-center">
        <div className="topbar-left">
          <span className="me-3">
            <i className="fas fa-envelope me-2"></i> abcd@.com
          </span>
          <span>
            <i className="fas fa-phone me-2"></i> +192 4553534 
          </span>
        </div>

        <div className="topbar-right">
          <a href="#" className="social-icon">
            <FaFacebook />
          </a>
          <a href="#" className="social-icon">
            <i className="fab fa-whatsapp"></i>
          </a>
          <a href="#" className="social-icon">
            <i className="fab fa-instagram"></i>
          </a>
        </div>
      </div>

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-custom px-3">
        
        {/* Logo */}
        <Link className="navbar-brand fw-bold" to="/">
          {props.title}
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          
          {/* Left menu */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" to="">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="shop">Product</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="login">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="state">UseState</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="effect">UseEffect</Link>
            </li>
          </ul>

          {/* Right icons */}
          <div className="nav-icons">
            <Link to="/cart" className="icon-btn">
              <i className="fas fa-shopping-cart"></i>
            </Link>
            <Link to="/login" className="icon-btn">
              <i className="fas fa-user"></i>
            </Link>
          </div>

        </div>
      </nav>
    </>
  );
};

export default Header;