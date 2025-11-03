import React, { useEffect, useRef } from "react";
import "./Nav.css";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Nav() {
  const navigate = useNavigate();
  const navbarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!navbarRef.current) return;
      if (window.scrollY > 10) {
        navbarRef.current.classList.add("navbar-scrolled");
      } else {
        navbarRef.current.classList.remove("navbar-scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogin = () => {
    navigate("/login");
  };

  const handleSignup = () => {
    navigate("/signup");
  };

  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-dark custom-navbar"
        aria-label="Primary navigation"
        ref={navbarRef}
      >
        <div className="container" id="container1">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img
              src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=50&h=50&auto=format&fit=crop"
              alt="Cambridge Logo"
              className="navbar-logo"
            />
            <span className="brand-text">
              Fashion-spot
            </span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="navbarNav"
          >
            <ul className="navbar-nav" id="navbar-nav">
              <li className="nav-item">
                <NavLink className="nav-link" to="/Home">
                  <i className="fas fa-home me-1"></i>
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/Services">
                  <i className="fas fa-shopping-bag me-1"></i>
                  Services
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/Contact">
                  <i className="fas fa-envelope me-1"></i>
                  Contact
                </NavLink>
              </li>
              <li className="nav-item">
                <div className="language-selector">
                  <label className="nav-link" htmlFor="languageSelect">
                    Language
                  </label>
                  <select
                    id="languageSelect"
                    className="language-dropdown"
                  >
                    <option value="en">English</option>
                    <option value="ur">Urdu</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                  </select>
                </div>
              </li>
            </ul>

            {/* Login/Signup Buttons - Top Right */}
            <div className="auth-buttons d-none d-lg-flex ms-auto">
              <button
                className="btn btn-outline-light btn-sm"
                onClick={handleLogin}
              >
                Login
              </button>
              <button className="btn btn-primary btn-sm" onClick={handleSignup}>
                SignUp
              </button>
            </div>

            {/* Mobile Auth Buttons inside collapse */}
            <div className="auth-buttons-mobile d-lg-none d-flex justify-content-center gap-2 mt-3 w-100">
              <button
                className="btn btn-outline-light btn-sm"
                onClick={handleLogin}
              >
                Login
              </button>
              <button className="btn btn-primary btn-sm" onClick={handleSignup}>
                SignUp
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
