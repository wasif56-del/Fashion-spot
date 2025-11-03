import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Order.css";

const Order = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order successful:");
    alert("Order successful!");
  };
  return (
    <>
      <div className="order-container">
        <div className="order-card">
          <div className="order-header">
            <h2>Complete Your Order</h2>
            <p>Fill in your details and payment information</p>
          </div>

          <form className="order-form">
            {/* Customer Information */}
            <div className="form-section">
              <h3>Customer Information</h3>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    className="form-control"
                    placeholder="First name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    className="form-control"
                    placeholder="Last name"
                  />
                </div>
              </div>
            </div>

            {/* Order Details */}
            <div className="form-section">
              <h3>Order Details</h3>
              <div className="form-group">
                <label htmlFor="items">Number of Items</label>
                <input
                  type="number"
                  id="items"
                  name="items"
                  className="form-control"
                  placeholder="Enter number of items"
                  min="1"
                  max="10"
                  defaultValue="1"
                />
              </div>

              <div className="form-group">
                <label htmlFor="product">Select Product</label>
                <select id="product" name="product" className="form-control">
                  <option value="">Select Items</option>
                  <option value="electronics">Track Suit $100</option>
                  <option value="clothing">T-Shirt $35</option>
                  <option value="books">Shirt $50</option>
                </select>
              </div>
            </div>

            {/* Payment Information */}
            <div className="form-section">
              <h3>Payment Information</h3>

              {/* Card Preview */}
              <div className="card-preview">
                <div className="card-chip"></div>
                <div className="card-number">**** **** **** ****</div>
                <div className="card-details">
                  <div className="card-name">CARDHOLDER NAME</div>
                  <div className="card-expiry">MM/YY</div>
                </div>
                <div className="card-logo">VISA</div>
              </div>

              <div className="form-group">
                <label htmlFor="cardNumber">Card Number</label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  className="form-control"
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expiry">Expiry Date</label>
                  <input
                    type="text"
                    id="expiry"
                    name="expiry"
                    className="form-control"
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cvc">CVC</label>
                  <input
                    type="text"
                    id="cvc"
                    name="cvc"
                    className="form-control"
                    placeholder="123"
                    maxLength="3"
                  />
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="order-summary">
              <div className="summary-item">
                <span>Subtotal:</span>
                <span>$0.00</span>
              </div>
              <div className="summary-item total">
                <span>Total:</span>
                <span>$0.00</span>
              </div>
            </div>

            <button type="submit" onClick={handleSubmit} className="btn-order">
              Complete Order
            </button>
          </form>

          <div className="order-footer">
            <p>
              Need to shop for more items?
              <a href="/services" className="order-link">
                {" "}
                Continue Shopping
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Order;
