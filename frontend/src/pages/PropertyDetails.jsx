
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/api";

const PropertyDetails = () => {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API}/properties/${id}`);
        setProperty(response.data.property || response.data);
      } catch (err) {
        console.error(err);
        setError("Property details load nahi ho paayi.");
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  // Read features from property description
  const description = property?.description || "";

  const getFeature = (pattern, fallback = "Not specified") => {
    const match = description.match(pattern);
    return match ? match[1] : fallback;
  };

  const bedrooms = getFeature(/(\d+)\s*Bedrooms?/i);
  const bathrooms = getFeature(/(\d+)\s*Bathrooms?/i);
  const toilets = getFeature(/(\d+)\s*Toilets?/i);
  const parking = getFeature(/(\d+)\s*(?:Car\s*)?Parking(?:\s*Spaces?)?/i);

  const handleEnquiry = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login before submitting an enquiry.");
        return;
      }

      await axios.post(
        `${API}/enquiries`,
        {
          property_id: Number(id),
          message,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Your enquiry has been submitted successfully!");
    } catch (err) {
      console.error(err);
      setMessage(
        err.response?.data?.message ||
        "Enquiry submit nahi hui. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="section">Loading property...</div>;
  if (error) return <div className="section">{error}</div>;
  if (!property) return <div className="section">Property not found.</div>;

  return (
    <div className="page-container section">

      <div className="property-details">

        <img
          src={property.image_url || "https://placehold.co/1200x700?text=Property"}
          alt={property.title || "Property"}
          className="details-image"
        />

        <div className="property-info">

          <span className="property-category">
            {property.category || "Property"}
          </span>

          <h1>{property.title}</h1>

          <p className="property-location">
            📍 {property.location}
          </p>

          <h2 className="property-price">
            ₹{Number(property.price || 0).toLocaleString("en-IN")}
          </h2>

          <div className="property-features-grid">

            <div className="feature-box">
              <span>🛏️</span>
              <h3>{bedrooms}</h3>
              <p>Bedrooms</p>
            </div>

            <div className="feature-box">
              <span>🛁</span>
              <h3>{bathrooms}</h3>
              <p>Bathrooms</p>
            </div>

            <div className="feature-box">
              <span>🚽</span>
              <h3>{toilets}</h3>
              <p>Toilets</p>
            </div>

            <div className="feature-box">
              <span>🚗</span>
              <h3>{parking}</h3>
              <p>Parking</p>
            </div>

            <div className="feature-box">
              <span>📐</span>
              <h3>{property.size || "N/A"}</h3>
              <p>Property Size</p>
            </div>

            <div className="feature-box">
              <span>🏠</span>
              <h3>{property.listing_type || "N/A"}</h3>
              <p>Listing Type</p>
            </div>

          </div>

          <div className="property-description">
            <h3>About This Property</h3>
            <p>{description || "Contact us for more information."}</p>
          </div>

        </div>
      </div>

      <div className="featured-content enquiry-section">

        <span>GET MORE INFORMATION</span>
        <h2>Interested in This Property?</h2>

        <p>
          Send us an enquiry and our team will help you.
        </p>

        <form onSubmit={handleEnquiry} className="auth-form">

          <textarea
            rows="5"
            placeholder="Write your enquiry message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <button
            type="submit"
            className="btn-primary"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Send Enquiry"}
          </button>

          {message && (
            <p className="enquiry-message" role="status">
              {message}
            </p>
          )}

        </form>

        <Link to="/properties" className="back-link">
          ← Back to Properties
        </Link>

      </div>

    </div>
  );
};

export default PropertyDetails;
