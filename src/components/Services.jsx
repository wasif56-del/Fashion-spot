// Services.js
import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Services.css";
import card1 from "./images/card1.jpeg";
import card2 from "./images/card2.jpg";

import card3 from "./images/card3.webp";

import card4 from "./images/card4.webp";

const Services = () => {
  const navigate = useNavigate();

  const handleOrder = () => {
    navigate("/Order");
  };
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-3">
            <div className="card" style={{ width: "18rem" }}>
              <img
                src={card1}
                style={{ height: "300px", width: "330px" }}
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Track suit</h5>
                <p className="card-text">
                  <hr />
                  <center className="original">Original Price $100</center>
                  <span className="discount-badge">50% OFF</span>
                  <center className="discount">Discount Price $50</center>
                </p>
                <hr />
                <button
                  className="btn btn-outline-light btn-md btn-buy"
                  style={{
                    width: "100px",
                    marginRight: "20px",
                    marginLeft: "8px",
                  }}
                  id="button"
                  to="/Order"
                  onClick={handleOrder}
                >
                  BUY now
                </button>
                <a
                  href="#"
                  className="btn btn-outline-light btn-sm btn-cart"
                  id="button"
                >
                  Add to Cart
                </a>
              </div>
            </div>
          </div>
          <div className="col-3">
            <div className="card" style={{ width: "18rem" }}>
              <img
                src={card2}
                style={{ height: "300px", width: "330px" }}
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Track suit</h5>
                <p className="card-text">
                  <hr />
                  <center className="original">Original Price $100</center>
                  <span className="discount-badge">50% OFF</span>
                  <center className="discount">Discount Price $50</center>
                </p>
                <hr />
                <button
                  className="btn btn-outline-light btn-md btn-buy"
                  style={{
                    width: "100px",
                    marginRight: "20px",
                    marginLeft: "8px",
                  }}
                  id="button"
                  to="/Order"
                  onClick={handleOrder}
                >
                  BUY now
                </button>
                <a
                  href="#"
                  className="btn btn-outline-light btn-sm btn-cart"
                  id="button"
                >
                  Add to Cart
                </a>
              </div>
            </div>
          </div>
          <div className="col-3">
            <div className="card" style={{ width: "18rem" }}>
              <img
                src={card3}
                style={{ height: "300px", width: "330px" }}
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Shirt</h5>
                <p className="card-text">
                  <hr />
                  <center className="original">Original Price $100</center>
                  <span className="discount-badge">50% OFF</span>
                  <center className="discount">Discount Price $50</center>
                </p>
                <hr />
                <button
                  className="btn btn-outline-light btn-md btn-buy"
                  style={{
                    width: "100px",
                    marginRight: "20px",
                    marginLeft: "8px",
                  }}
                  id="button"
                  to="/Order"
                  onClick={handleOrder}
                >
                  BUY now
                </button>
                <a
                  href="#"
                  className="btn btn-outline-light btn-sm btn-cart"
                  id="button"
                >
                  Add to Cart
                </a>
              </div>
            </div>
          </div>
          <div className="col-3">
            <div className="card" style={{ width: "18rem" }}>
              <img
                src={card4}
                style={{ height: "300px", width: "330px" }}
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">T-Shirt</h5>
                <p className="card-text">
                  <hr />
                  <center className="original">Original Price $100</center>
                  <span className="discount-badge">50% OFF</span>
                  <center className="discount">Discount Price $50</center>
                </p>
                <hr />
                <button
                  className="btn btn-outline-light btn-md btn-buy"
                  style={{
                    width: "100px",
                    marginRight: "20px",
                    marginLeft: "8px",
                  }}
                  id="button"
                  to="/Order"
                  onClick={handleOrder}
                >
                  BUY now
                </button>
                <a
                  href="#"
                  className="btn btn-outline-light btn-sm btn-cart"
                  id="button"
                >
                  Add to Cart
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-3">
            <div className="card" style={{ width: "18rem" }}>
              <img
                src={card4}
                style={{ height: "300px", width: "330px" }}
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Track Suit</h5>
                <p className="card-text">
                  <hr />
                  <center className="original">Original Price $100</center>
                  <span className="discount-badge">50% OFF</span>
                  <center className="discount">Discount Price $50</center>
                </p>
                <hr />
                <button
                  className="btn btn-outline-light btn-md btn-buy"
                  style={{
                    width: "100px",
                    marginRight: "20px",
                    marginLeft: "8px",
                  }}
                  id="button"
                  to="/Order"
                  onClick={handleOrder}
                >
                  BUY now
                </button>
                <a
                  href="#"
                  className="btn btn-outline-light btn-sm btn-cart"
                  id="button"
                >
                  Add to Cart
                </a>
              </div>
            </div>
          </div>
          <div className="col-3">
            <div className="card" style={{ width: "18rem" }}>
              <img
                src={card3}
                style={{ height: "300px", width: "330px" }}
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Shirt</h5>
                <p className="card-text">
                  <hr />
                  <center className="original">Original Price $100</center>
                  <span className="discount-badge">50% OFF</span>
                  <center className="discount">Discount Price $50</center>
                </p>
                <hr />
                <button
                  className="btn btn-outline-light btn-md btn-buy"
                  style={{
                    width: "100px",
                    marginRight: "20px",
                    marginLeft: "8px",
                  }}
                  id="button"
                  to="/Order"
                  onClick={handleOrder}
                >
                  BUY now
                </button>
                <a
                  href="#"
                  className="btn btn-outline-light btn-sm btn-cart"
                  id="button"
                >
                  Add to Cart
                </a>
              </div>
            </div>
          </div>
          <div className="col-3">
            <div className="card" style={{ width: "18rem" }}>
              <img
                src={card2}
                style={{ height: "300px", width: "330px" }}
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Track suit</h5>
                <p className="card-text">
                  <hr />
                  <center className="original">Original Price $100</center>
                  <span className="discount-badge">50% OFF</span>
                  <center className="discount">Discount Price $50</center>
                </p>
                <hr />
                <button
                  className="btn btn-outline-light btn-md btn-buy"
                  style={{
                    width: "100px",
                    marginRight: "20px",
                    marginLeft: "8px",
                  }}
                  id="button"
                  to="/Order"
                  onClick={handleOrder}
                >
                  BUY now
                </button>
                <a
                  href="#"
                  className="btn btn-outline-light btn-sm btn-cart"
                  id="button"
                >
                  Add to Cart
                </a>
              </div>
            </div>
          </div>
          <div className="col-3">
            <div className="card" style={{ width: "18rem" }}>
              <img
                src={card1}
                style={{ height: "300px", width: "330px" }}
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Track suit</h5>
                <p className="card-text">
                  <hr />
                  <center className="original">Original Price $100</center>
                  <span className="discount-badge">50% OFF</span>
                  <center className="discount">Discount Price $50</center>
                </p>
                <hr />
                <button
                  className="btn btn-outline-light btn-md btn-buy"
                  style={{
                    width: "100px",
                    marginRight: "20px",
                    marginLeft: "8px",
                  }}
                  id="button"
                  to="/Order"
                  onClick={handleOrder}
                >
                  BUY now
                </button>
                <a
                  href="#"
                  className="btn btn-outline-light btn-sm btn-cart"
                  id="button"
                >
                  Add to Cart
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
