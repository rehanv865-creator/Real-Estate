import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/api";

const Commercial = () => {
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

        // Only show COMMERCIAL properties
        const commercialProperties = data.filter(
          (property) =>
            String(property.listing_type || "").toLowerCase() === "commercial"
        );

        setProperties(commercialProperties);
      } catch (err) {
        console.error("Commercial properties error:", err);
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
        <h2>Commercial Properties</h2>
        <p>Discover premium commercial spaces for your business.</p>
      </div>

      {loading && <p>Loading properties...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && properties.length === 0 && (
        <p>No commercial properties available right now.</p>
      )}

      <div className="property-grid">
        {properties.map((property) => (
          <div className="property-card" key={property.id}>
            <img
              src={
                property.image_url ||
                "https://placehold.co/600x400?text=Property"
              }
              alt={property.title || "Commercial Property"}
            />

            <div className="property-info">
              <h3>{property.title}</h3>
              <p>{property.location}</p>

              <h3>
                ₹{Number(property.price || 0).toLocaleString("en-IN")}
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

export default Commercial;