import React from "react";
import "./Cart.css";
import { FiCreditCard, FiTruck, FiShield, FiLock } from "react-icons/fi";

export default function Checkout() {
  return (
    <div className="checkout">

      <div className="checkout-header">
        <h1>Secure Checkout</h1>
        <p>Complete your order in just a few steps.</p>
      </div>

      <div className="checkout-container">

        {/* LEFT */}

        <div className="checkout-left">

          <div className="checkout-card">

            <h2>Shipping Address</h2>

            <div className="form-grid">

              <input placeholder="Full Name" />
              <input placeholder="Phone Number" />
              <input placeholder="Email Address" />
              <input placeholder="City" />
              <input placeholder="Postal Code" />
              <input placeholder="Country" />

            </div>

            <textarea placeholder="Street Address"></textarea>

          </div>

          <div className="checkout-card">

            <h2>
              <FiCreditCard />
              Payment Method
            </h2>

            
            <div className="payment-box">
              💵 Cash On Delivery
            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="checkout-right">

          <div className="summary-card">

            <h2>Order Summary</h2>

            <div className="summary-item">
              <span>Luxury Headphones</span>
              <span>$149</span>
            </div>

            <div className="summary-item">
              <span>Smart Watch</span>
              <span>$249</span>
            </div>

            <div className="summary-item">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="summary-item">
              <span>Tax</span>
              <span>$20</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>$418</span>
            </div>

            <button className="place-order">
              <FiLock />
              Place Order
            </button>

          </div>

          <div className="secure-box">

            <div>
              <FiShield />
              <span>100% Secure Payment</span>
            </div>

            <div>
              <FiTruck />
              <span>Fast Delivery</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}