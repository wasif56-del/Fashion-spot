import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Nav from './Nav';
import './App.css';

function App() {
  return (
    <Router>
      <div className="tourism-app">
        <Nav />
        
        {/* Hero Section */}
        <section className="hero">
          <div className="container">
            <div className="hero-content">
              <h1>Discover Amazing Places</h1>
              <p>Find your next adventure with our travel recommendations</p>
              <div className="search">
                <input type="text" placeholder="Where do you want to go?" />
                <input type="date" />
                <input type="date" />
                <button className="btn btn-primary">Search</button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section">
          <div className="container">
            <h2>Our Services</h2>
            <div className="grid cards">
              <div className="card">
                <div className="card-image"></div>
                <div className="card-body">
                  <h3>Beach Destinations</h3>
                  <ul className="chips">
                    <li>Relaxation</li>
                    <li>Water Sports</li>
                  </ul>
                  <p>Discover beautiful beaches around the world</p>
                </div>
              </div>
              <div className="card">
                <div className="card-image mountain"></div>
                <div className="card-body">
                  <h3>Mountain Adventures</h3>
                  <ul className="chips">
                    <li>Hiking</li>
                    <li>Nature</li>
                  </ul>
                  <p>Explore breathtaking mountain landscapes</p>
                </div>
              </div>
              <div className="card">
                <div className="card-image city"></div>
                <div className="card-body">
                  <h3>City Tours</h3>
                  <ul className="chips">
                    <li>Culture</li>
                    <li>History</li>
                  </ul>
                  <p>Experience vibrant city life and culture</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="section muted">
          <div className="container">
            <div className="two-col">
              <div>
                <h2>About Our Travel Platform</h2>
                <p>We help you discover amazing destinations and plan unforgettable trips. Our platform connects you with the best travel experiences worldwide.</p>
                <div className="cta">
                  <span>Ready to explore?</span>
                  <button className="btn btn-secondary">Get Started</button>
                </div>
              </div>
              <div className="about-image"></div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <div className="container">
            <h2>Contact Us</h2>
            <p>Get in touch with our travel experts</p>
          </div>
        </section>

        {/* Footer */}
        <footer className="site-footer">
          <div className="container">
            <div className="footer-grid">
              <div className="newsletter">
                <label>Stay updated with travel deals</label>
                <div className="row">
                  <input type="email" placeholder="Enter your email" />
                  <button className="btn btn-primary">Subscribe</button>
                </div>
              </div>
              <div className="links">
                <a href="#home">Home</a>
                <a href="#services">Services</a>
                <a href="#contact">Contact</a>
              </div>
            </div>
            <div className="legal">
              <p>&copy; 2024 Travel Platform. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;