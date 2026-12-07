import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    setLoading(true);

    try {
      // General contact endpoint required in backend
      await axios.post(`${API}/contact`, form);

      setStatus("Thank you! Your message has been submitted.");

      setForm({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact error:", error);
      setStatus(
        error.response?.data?.message ||
        "Message could not be sent. Please contact us directly."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <span>WE ARE HERE TO HELP</span>
        <h1>Let's Find Your Dream Property</h1>
        <p>
          Contact Royal Realty for buying, renting,
          selling and commercial property services.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <span className="contact-label">GET IN TOUCH</span>
          <h2>Let's Talk About Your Property</h2>

          <p>
            Our team is ready to help you find
            the perfect property.
          </p>

          <div className="contact-item">
            <div className="contact-icon">☎</div>
            <div>
              <h3>Phone Number</h3>
              <a href="tel:9328528276">
                +91 93285 28276
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">✉</div>
            <div>
              <h3>Email Address</h3>
              <a href="mailto:rehanv865@gmail.com">
                rehanv865@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">⌖</div>
            <div>
              <h3>Our Location</h3>
              <p>Anand, Gujarat, India</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">◷</div>
            <div>
              <h3>Working Hours</h3>
              <p>Monday - Saturday</p>
            </div>
          </div>

          <a
            className="whatsapp-button"
            href="https://wa.me/919328528276"
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <h2>Send Us a Message</h2>
          <p>Fill out the form and we will get back to you.</p>

          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <label>Your Message</label>
          <textarea
            name="message"
            rows="5"
            placeholder="How can we help you?"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message →"}
          </button>

          {status && <p className="contact-status">{status}</p>}
        </form>

      </div>
    </div>
  );
};

export default Contact;