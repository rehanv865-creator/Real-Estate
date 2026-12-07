import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="page-container section">
      <div className="section-heading">
        <span>ABOUT ROYAL REALTY</span>
        <h2>We Help You Find Your Dream Property</h2>
        <p>
          Your trusted partner for buying, renting and selling properties.
        </p>
      </div>

      <div className="about-section">
        <div>
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000"
            alt="Modern luxury property"
            style={{
              width: "100%",
              borderRadius: "16px",
              objectFit: "cover",
            }}
          />
        </div>

        <div>
          <span>WHO WE ARE</span>
          <h2>Your Trusted Real Estate Partner</h2>

          <p>
            Royal Realty is a real estate platform designed to make property
            searching simple, transparent and convenient.
          </p>

          <p>
            Whether you want to buy your dream home, rent a property,
            sell your property or find a commercial space, we help you
            explore the right opportunities.
          </p>

          <h3>Why Choose Royal Realty?</h3>

          <ul>
            <li>Easy property discovery</li>
            <li>Buy, Rent and Commercial listings</li>
            <li>Detailed property information</li>
            <li>Simple enquiry process</li>
            <li>User-friendly experience</li>
          </ul>

          <Link to="/contact" className="primary-btn">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;