// Contact.jsx
import React, { useState } from "react";
import "./Contact.css";

const initialForm = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Please enter your name";
    if (!form.email.trim()) newErrors.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Enter a valid email";
    if (!form.subject.trim()) newErrors.subject = "Please add a subject";
    if (!form.message.trim()) newErrors.message = "Please write a message";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      setStatus("submitting");
      // Fake async submission
      await new Promise((res) => setTimeout(res, 900));
      setStatus("success");
      setForm(initialForm);
      setErrors({});
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section className="contact-section">
      <div className="container contact-container">
        <div className="contact-header text-center">
          <h1 className="contact-title">Get in touch</h1>
          <p className="contact-subtitle">We'd love to hear from you. Send us a message and we’ll respond as soon as possible.</p>
        </div>

        <div className="row g-4 align-items-stretch contact-grid">
          <div className="col-12 col-lg-6">
            <div className="card contact-card h-100">
              <div className="card-body p-4 p-md-5">
                <h2 className="card-title h4 mb-4">Send a message</h2>
                <form noValidate onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label htmlFor="name" className="form-label">Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        className={`form-control ${errors.name ? "is-invalid" : ""}`}
                        placeholder="Jane Doe"
                        value={form.name}
                        onChange={handleChange}
                        autoComplete="name"
                      />
                      {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                    </div>

                    <div className="col-12 col-md-6">
                      <label htmlFor="email" className="form-label">Email</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className={`form-control ${errors.email ? "is-invalid" : ""}`}
                        placeholder="jane@example.com"
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>

                    <div className="col-12">
                      <label htmlFor="subject" className="form-label">Subject</label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        className={`form-control ${errors.subject ? "is-invalid" : ""}`}
                        placeholder="How can we help?"
                        value={form.subject}
                        onChange={handleChange}
                      />
                      {errors.subject && <div className="invalid-feedback">{errors.subject}</div>}
                    </div>

                    <div className="col-12">
                      <label htmlFor="message" className="form-label">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        className={`form-control ${errors.message ? "is-invalid" : ""}`}
                        placeholder="Write your message here..."
                        value={form.message}
                        onChange={handleChange}
                      />
                      {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                    </div>

                    <div className="col-12 d-grid">
                      <button
                        type="submit"
                        className="btn btn-primary submit-btn"
                        disabled={status === "submitting"}
                      >
                        {status === "submitting" ? "Sending..." : "Send message"}
                      </button>
                    </div>
                  </div>
                </form>

                {status === "success" && (
                  <div className="alert alert-success mt-3 mb-0" role="alert">
                    Thanks! Your message has been sent.
                  </div>
                )}
                {status === "error" && (
                  <div className="alert alert-danger mt-3 mb-0" role="alert">
                    Something went wrong. Please try again.
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="card contact-info-card h-100">
              <div className="card-body p-4 p-md-5">
                <h2 className="card-title h4 mb-4">Contact information</h2>

                <div className="info-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <div className="info-label">Address</div>
                    <div className="info-value">123 Fashion Ave, Suite 500, New York, NY</div>
                  </div>
                </div>

                <div className="info-item">
                  <i className="fas fa-phone-alt"></i>
                  <div>
                    <div className="info-label">Phone</div>
                    <a className="info-link" href="tel:+1234567890">+1 (234) 567-890</a>
                  </div>
                </div>

                <div className="info-item">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <div className="info-label">Email</div>
                    <a className="info-link" href="mailto:support@fashionspot.com">support@fashionspot.com</a>
                  </div>
                </div>

                <div className="divider" />

                <div className="socials">
                  <a className="social-link" href="#" aria-label="Facebook">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a className="social-link" href="#" aria-label="Instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a className="social-link" href="#" aria-label="Twitter">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a className="social-link" href="#" aria-label="Pinterest">
                    <i className="fab fa-pinterest-p"></i>
                  </a>
                </div>

                <div className="mini-map mt-4">
                  <img
                    src="https://images.unsplash.com/photo-1556306535-0f09a537f5ff?q=80&w=1200&auto=format&fit=crop"
                    alt="Map preview"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
