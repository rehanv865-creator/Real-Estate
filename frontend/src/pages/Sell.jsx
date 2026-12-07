import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

const Sell = () => {
  const [form, setForm] = useState({
    title: "",
    location: "",
    price: "",
    size: "",
    category: "",
    description: "",
    image_url: "",
    listing_type: "buy",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      await axios.post(`${API}/properties`, form);

      setMessage(
        "Property details submitted successfully!"
      );

      setForm({
        title: "",
        location: "",
        price: "",
        size: "",
        category: "",
        description: "",
        image_url: "",
        listing_type: "buy",
      });
    } catch (error) {
      console.error("Property submission error:", error);
      setMessage(
        error.response?.data?.message ||
        "Property submit nahi hui. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container section">
      <div className="section-heading">
        <span>SELL WITH ROYAL REALTY</span>
        <h2>List Your Property</h2>
        <p>Share your property details with us.</p>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Property Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Property Location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Expected Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="size"
          placeholder="Property Size (e.g. 1200 sq.ft)"
          value={form.size}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Property Category</option>
          <option value="House">House</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Plot">Plot</option>
          <option value="Commercial">Commercial</option>
        </select>

        <select
          name="listing_type"
          value={form.listing_type}
          onChange={handleChange}
          required
        >
          <option value="buy">For Sale</option>
          <option value="rent">For Rent</option>
          <option value="commercial">Commercial</option>
        </select>

        <input
          type="url"
          name="image_url"
          placeholder="Property Image URL"
          value={form.image_url}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Property Description"
          value={form.description}
          onChange={handleChange}
          rows="5"
          required
        />

        <button
          type="submit"
          className="primary-btn"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Property"}
        </button>

        {message && <p>{message}</p>}
      </form>
    </div>
  );
};

export default Sell;