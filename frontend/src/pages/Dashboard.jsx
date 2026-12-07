import React from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch (error) {
    user = {};
  }

  return (
    <div className="page-container section">

      {/* Dashboard Heading */}
      <div className="section-heading">
        <span>ROYAL REALTY ACCOUNT</span>
        <h2>Welcome Back, {user.name || "User"}!</h2>
        <p>
          Manage your account and explore your property activities.
        </p>
      </div>

      {/* Welcome Banner */}
      <div className="dashboard-banner">
        <div>
          <span>YOUR PROPERTY JOURNEY</span>
          <h2>Find Your Perfect Place</h2>
          <p>
            Buy, rent or sell properties with Royal Realty.
          </p>

          <Link to="/buy" className="primary-btn">
            Explore Properties
          </Link>
        </div>
      </div>

      {/* Profile Section */}
      <div className="dashboard-profile">
        <div>
          <span>MY PROFILE</span>
          <h2>{user.name || "User"}</h2>
          <p>{user.email || "Email not available"}</p>
        </div>

        <div className="profile-icon">
          {String(user.name || "U").charAt(0).toUpperCase()}
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="section-heading">
        <span>QUICK ACCESS</span>
        <h2>Manage Your Account</h2>
      </div>

      <div className="category-grid">

        <Link to="/my-enquiries" className="category-card">
          <div className="dashboard-icon">📩</div>
          <h3>My Enquiries</h3>
          <p>
            View your property enquiries and their status.
          </p>
          <span>View Enquiries →</span>
        </Link>

        <Link to="/properties" className="category-card">
          <div className="dashboard-icon">🏠</div>
          <h3>Explore Properties</h3>
          <p>
            Discover properties available for buying and renting.
          </p>
          <span>Explore Now →</span>
        </Link>

        <Link to="/sell" className="category-card">
          <div className="dashboard-icon">🏢</div>
          <h3>Sell Property</h3>
          <p>
            Share your property details with Royal Realty.
          </p>
          <span>List Property →</span>
        </Link>

        <Link to="/contact" className="category-card">
          <div className="dashboard-icon">☎️</div>
          <h3>Contact Support</h3>
          <p>
            Get help from our real estate support team.
          </p>
          <span>Contact Us →</span>
        </Link>

      </div>

      {/* Help Section */}
      <div className="featured-content">
        <h3>Need Assistance?</h3>
        <p>
          Our team is ready to help you with your property journey.
        </p>

        <Link to="/contact" className="btn-primary">
          Get In Touch
        </Link>
      </div>

    </div>
  );
};

export default Dashboard;