import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/api";

const Rent = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await axios.get(`${API}/properties`);

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.properties || [];

        // Only show properties listed for RENT
        const rentProperties = data.filter(
          (property) =>
            String(property.listing_type || "").toLowerCase() === "rent"
        );

        setProperties(rentProperties);
      } catch (err) {
        console.error("Rent properties error:", err);
        setError("Properties load nahi ho paayi. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  return (
    <div className="page-container section">
      <div className="section-heading">
        <span>ROYAL REALTY COLLECTION</span>
        <h2>Properties for Rent</h2>
        <p>Find a comfortable place to live with the perfect rental property.</p>
      </div>

      {loading && <p>Loading properties...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && properties.length === 0 && (
        <p>No rental properties available right now.</p>
      )}

      <div className="property-grid">
        {properties.map((property) => (
          <div className="property-card" key={property.id}>
            <img
              src={
                property.image_url ||
                "https://placehold.co/600x400?text=Property"
              }
              alt={property.title || "Property"}
            />

            <div className="property-info">
              <h3>{property.title}</h3>
              <p>{property.location}</p>

              <h3>
                ₹{Number(property.price || 0).toLocaleString("en-IN")} / Month
              </h3>

              <Link
                to={`/property/${property.id}`}
                className="btn-primary"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rent;