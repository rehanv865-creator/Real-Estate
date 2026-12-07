import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            FIND YOUR PERFECT PROPERTY
          </span>

          <h1>
            Find Your Dream
            <br />
            <span>Home With Royal Realty</span>
          </h1>

          <p>
            Discover premium properties for buying, renting
            and investing. Your perfect property journey
            starts here.
          </p>

          <div className="hero-buttons">
            <Link to="/properties" className="btn-primary">
              Explore Properties
            </Link>

            <Link to="/sell" className="btn-outline">
              Sell Property
            </Link>
          </div>
        </div>
      </section>

      {/* Property Categories */}
      <section className="categories section">
        <div className="section-heading">
          <span>EXPLORE OPTIONS</span>
          <h2>Find Properties Your Way</h2>
          <p>Choose the property category that suits you.</p>
        </div>

        <div className="category-grid">

          <Link to="/buy" className="category-card">
            <div className="category-icon">⌂</div>
            <h3>Buy Property</h3>
            <p>Find your dream home.</p>
          </Link>

          <Link to="/rent" className="category-card">
            <div className="category-icon">⌂</div>
            <h3>Rent Property</h3>
            <p>Explore rental properties.</p>
          </Link>

          <Link to="/sell" className="category-card">
            <div className="category-icon">＋</div>
            <h3>Sell Property</h3>
            <p>List your property with us.</p>
          </Link>

          <Link to="/commercial" className="category-card">
            <div className="category-icon">▦</div>
            <h3>Commercial</h3>
            <p>Explore commercial spaces.</p>
          </Link>

        </div>
      </section>

      {/* Featured Properties */}
      <section className="featured section">
        <div className="section-heading">
          <span>OUR COLLECTION</span>
          <h2>Explore Our Properties</h2>
          <p>Discover properties that match your lifestyle.</p>
        </div>

        <div className="featured-content">
          <h3>Looking for your next property?</h3>
          <p>
            Browse our property collection and find the
            perfect place for your future.
          </p>

          <Link to="/properties" className="btn-primary">
            View All Properties
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section section">
        <div>
          <span>WHY ROYAL REALTY</span>
          <h2>Your Trusted Real Estate Partner</h2>
          <p>
            Royal Realty helps you discover properties with
            confidence. Whether you want to buy, rent or
            sell, we make your property journey easier.
          </p>

          <Link to="/about" className="btn-primary">
            Learn More
          </Link>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-banner">
        <h2>Ready to Find Your Perfect Property?</h2>
        <p>Let's make your property dreams a reality.</p>

        <Link to="/contact" className="btn-light">
          Contact Us
        </Link>
      </section>

    </div>
  );
};

export default Home;