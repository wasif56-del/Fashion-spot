import React from 'react';
import './Home.css';
import { Link, NavLink, useNavigate } from "react-router-dom";

const Home = () => {
   const navigate = useNavigate();
  
    const handleOrder = () => {
      navigate("/Services");
    };
  return (
    <>
      <div className="hero-section">
        <div className="discount-badge">
          <div className="discount-badge-content">
            <span className="discount-text">50% OFF</span>
            <span className="discount-subtext">Winter Sale</span>
          </div>
        </div>
        
        <div className="hero-overlay">
          <div className="container">
            <div className="row align-items-center min-vh-100">
              <div className="col-lg-6 mb-5">
                <div className="hero-content text-white">
                  <h1 className="display-4 fw-bold mb-4">
                    Welcome to Fashion-spot
                  </h1>
                  <p className="lead mb-4">
                    Discover the latest trends in clothing and accessories. 
                    From casual wear to formal attire, we have everything you need to express your unique style.
                  </p>
                  <div className="hero-buttons">
                    <button onClick={handleOrder} className="btn btn-primary btn-lg me-3">
                      Shop Now
                    </button>
                    <button className="btn btn-outline-light btn-lg">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 mb-5">
                <div className="hero-image">
                  <img 
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop" 
                    alt="Fashion Store" 
                    className="img-fluid rounded shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;