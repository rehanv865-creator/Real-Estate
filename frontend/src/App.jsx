import "./App.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Routes, Route, Link, useNavigate, useParams
} from "react-router-dom";

import HomePage from "./pages/Home";
import BuyPage from "./pages/Buy";
import RentPage from "./pages/Rent";
import CommercialPage from "./pages/Commercial";
import SellPage from "./pages/Sell";
import AboutPage from "./pages/About";
import ContactPage from "./pages/Contact";
import DashboardPage from "./pages/Dashboard";
import PropertyDetailsPage from "./pages/PropertyDetails";

const API = "http://localhost:5000/api";

const request = axios.create({
  baseURL: API
});

request.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// NAVBAR
function Navbar() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Royal <span>Realty.</span>
      </Link>

      <div className="navlinks">
        <Link to="/">Home</Link>
        <Link to="/properties">Properties</Link>
        <Link to="/buy">Buy</Link>
        <Link to="/rent">Rent</Link>
        <Link to="/commercial">Commercial</Link>
        <Link to="/sell">Sell</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        {user && <Link to="/dashboard">Dashboard</Link>}
        {user && <Link to="/my-enquiries">My Enquiries</Link>}

        {user?.role === "admin" && (
          <>
            <Link to="/admin/properties">Manage Properties</Link>
            <Link to="/admin/enquiries">Manage Enquiries</Link>
          </>
        )}

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="navbtn">Register</Link>
          </>
        ) : (
          <button onClick={logout} className="logout">Logout</button>
        )}
      </div>
    </nav>
  );
}

// HOME PAGE
function Home() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    request.get("/properties")
      .then(res => setProperties(res.data.slice(0, 3)))
      .catch(console.error);
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">FIND YOUR PERFECT PLACE</p>
          <h1>
            Find Your Dream<br />
            <span>Property Today.</span>
          </h1>
          <p>
            Discover beautiful homes, apartments and villas
            in your favourite locations.
          </p>
          <Link to="/properties" className="primary-btn">
            Explore Properties →
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Featured Properties</h2>
          </div>
          <Link to="/properties">View All →</Link>
        </div>

        <div className="property-grid">
          {properties.map(p => (
            <PropertyCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section className="features section">
        <h2>Why Choose Royal Realty?</h2>

        <div className="property-grid">
          <div className="feature">
            <h3>🏠 Quality Properties</h3>
            <p>Explore a wide range of properties.</p>
          </div>

          <div className="feature">
            <h3>🔍 Easy Search</h3>
            <p>Find properties by location and category.</p>
          </div>

          <div className="feature">
            <h3>🤝 Easy Enquiry</h3>
            <p>Contact us about your favourite property.</p>
          </div>
        </div>
      </section>
    </>
  );
}

// PROPERTY CARD
function PropertyCard({ p }) {
  return (
    <div className="property-card">
      <img
        src={p.image_url || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9"}
        alt={p.title}
      />

      <div className="card-content">
        <span className="category">{p.category}</span>
        <h3>{p.title}</h3>
        <p>📍 {p.location}</p>

        <div className="card-bottom">
          <strong>₹{Number(p.price).toLocaleString("en-IN")}</strong>
          <Link to={`/property/${p.id}`}>View Details →</Link>
        </div>
      </div>
    </div>
  );
}

// ALL PROPERTIES
function Properties() {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    request.get("/properties", { params: { search } })
      .then(res => {
        setProperties(res.data);
        setError("");
      })
      .catch(() => setError("Unable to load properties."));
  }, [search]);

  return (
    <section className="section">
      <p className="eyebrow">EXPLORE</p>
      <h2>Available Properties</h2>

      <input
        className="search-input"
        placeholder="Search by property, location or category..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <div className="property-grid">
        {properties.map(p => (
          <PropertyCard key={p.id} p={p} />
        ))}
      </div>

      {properties.length === 0 && <p>No properties found.</p>}
    </section>
  );
}

// PROPERTY DETAILS
function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    request.get(`/properties/${id}`)
      .then(res => setProperty(res.data))
      .catch(() => setResult("Property not found"));
  }, [id]);

  async function submitEnquiry(e) {
    e.preventDefault();

    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    try {
      const res = await request.post("/enquiries", {
        property_id: Number(id),
        message
      });

      setResult(res.data.message);
      setMessage("");
    } catch (err) {
      setResult(err.response?.data?.message || "Enquiry failed");
    }
  }

  if (!property) {
    return (
      <section className="section">
        {result || "Loading..."}
      </section>
    );
  }

  return (
    <section className="section details">
      <img
        src={property.image_url || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9"}
        alt={property.title}
        className="detail-image"
      />

      <div className="detail-info">
        <span className="category">{property.category}</span>

        <h1
          className="property-title"
          style={{
            display: "block",
            position: "static",
            width: "100%",
            maxWidth: "100%",
            height: "auto",
            minHeight: "0",
            margin: "15px 0 20px",
            padding: "0",
            fontSize: "clamp(28px, 4vw, 46px)",
            lineHeight: "1.3",
            textAlign: "center",
            whiteSpace: "normal",
            overflow: "visible",
            overflowWrap: "anywhere",
            wordBreak: "normal",
            letterSpacing: "normal",
            transform: "none"
          }}
        >
          {property.title}
        </h1>

        <h2>
          ₹{Number(property.price).toLocaleString("en-IN")}
        </h2>

        <p>📍 {property.location}</p>
        <p>📐 {property.size}</p>
        <p>{property.description}</p>

        <h3>Property Enquiry</h3>

        <form onSubmit={submitEnquiry}>
          <textarea
            placeholder="Write your enquiry..."
            value={message}
            onChange={e => setMessage(e.target.value)}
            required
          />

          <button type="submit" className="primary-btn">
            Submit Enquiry
          </button>
        </form>

        {result && <p>{result}</p>}
      </div>
    </section>
  );
}

// REGISTER
function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  function change(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function submit(e) {
    e.preventDefault();

    try {
      const res = await request.post("/register", form);
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed");
    }
  }

  return (
    <AuthLayout title="Create Account">
      <form onSubmit={submit}>
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={change}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={change}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password (minimum 6 characters)"
          value={form.password}
          onChange={change}
          minLength="6"
          required
        />

        <button className="primary-btn">Register</button>
      </form>

      <p className="error">{message}</p>
      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </AuthLayout>
  );
}

// LOGIN
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();

    try {
      const res = await request.post("/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate(
        res.data.user.role === "admin" ? "/admin" : "/dashboard"
      );
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <AuthLayout title="Welcome Back">
      <form onSubmit={submit}>
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button className="primary-btn">Login</button>
      </form>

      <p className="error">{message}</p>
      <p>
        New user? <Link to="/register">Create Account</Link>
      </p>
    </AuthLayout>
  );
}

// AUTH LAYOUT
function AuthLayout({ title, children }) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">ROYAL REALTY</p>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}

// USER DASHBOARD
function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user) return <NavigateLogin />;

  return (
    <section className="section">
      <p className="eyebrow">USER PANEL</p>
      <h2>Welcome, {user.name}</h2>

      <div className="dashboard-grid">
        <Link to="/properties" className="dashboard-card">
          <h3>🏠 Browse Properties</h3>
          <p>Find your dream property.</p>
        </Link>

        <Link to="/my-enquiries" className="dashboard-card">
          <h3>📩 My Enquiries</h3>
          <p>View your submitted enquiries.</p>
        </Link>
      </div>
    </section>
  );
}

// REDIRECT TO LOGIN
function NavigateLogin() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/login");
  }, [navigate]);

  return <p className="section">Please login...</p>;
}

// MY ENQUIRIES
function MyEnquiries() {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    request.get("/my-enquiries")
      .then(res => setItems(res.data))
      .catch(err => {
        setMessage(err.response?.data?.message || "Please login");
      });
  }, []);

  return (
    <section className="section">
      <h2>My Enquiries</h2>
      <p>{message}</p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Location</th>
              <th>Message</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {items.map(e => (
              <tr key={e.id}>
                <td>{e.title}</td>
                <td>{e.location}</td>
                <td>{e.message}</td>
                <td>{e.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {items.length === 0 && <p>No enquiries submitted yet.</p>}
    </section>
  );
}

// ADMIN DASHBOARD
function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user || user.role !== "admin") {
    return <NavigateLogin />;
  }

  return (
    <section className="section">
      <p className="eyebrow">ADMIN PANEL</p>
      <h2>Admin Dashboard</h2>

      <div className="dashboard-grid">
        <Link to="/admin/properties" className="dashboard-card">
          <h3>🏠 Property Management</h3>
          <p>Add, view, edit and delete properties.</p>
        </Link>

        <Link to="/admin/enquiries" className="dashboard-card">
          <h3>📩 Enquiry Management</h3>
          <p>View and update customer enquiries.</p>
        </Link>
      </div>
    </section>
  );
}

// PROPERTY MANAGEMENT
const emptyProperty = {
  title: "",
  location: "",
  price: "",
  size: "",
  category: "",
  description: "",
  image_url: "",
  listing_type: "buy"
};

function PropertyManagement() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyProperty);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  async function load() {
    try {
      const res = await request.get("/properties");
      setItems(res.data);
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Unable to load properties"
      );
    }
  }

  useEffect(() => {
    load();
  }, []);

  function change(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function submit(e) {
    e.preventDefault();

    try {
      if (editing) {
        await request.put(`/properties/${editing}`, form);
        setMessage("Property updated successfully");
      } else {
        await request.post("/properties", form);
        setMessage("Property added successfully");
      }

      setForm(emptyProperty);
      setEditing(null);
      await load();
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Operation failed"
      );
    }
  }

  function edit(p) {
    setForm({
      title: p.title,
      location: p.location,
      price: p.price,
      size: p.size,
      category: p.category,
      description: p.description || "",
      image_url: p.image_url || "",
      listing_type: p.listing_type || "buy"
    });

    setEditing(p.id);
    window.scrollTo(0, 0);
  }

  async function remove(id) {
    if (!window.confirm("Are you sure you want to delete this property?")) {
      return;
    }

    try {
      await request.delete(`/properties/${id}`);
      setMessage("Property deleted successfully");
      await load();
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Delete failed"
      );
    }
  }

  return (
    <section className="section">
      <h2>Property Management</h2>
      <p>{message}</p>

      <form className="property-form" onSubmit={submit}>
        <h3>{editing ? "Edit Property" : "Add New Property"}</h3>

        <input
          name="title"
          placeholder="Property Name"
          value={form.title}
          onChange={change}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={change}
          required
        />

        <input
          name="price"
          type="number"
          min="1"
          placeholder="Price"
          value={form.price}
          onChange={change}
          required
        />

        <input
          name="size"
          placeholder="Property Size"
          value={form.size}
          onChange={change}
          required
        />

        <select
          name="category"
          value={form.category}
          onChange={change}
          required
        >
          <option value="">Select Category</option>
          <option>House</option>
          <option>Apartment</option>
          <option>Villa</option>
          <option>Plot</option>
          <option>Commercial</option>
        </select>

        <input
          name="image_url"
          placeholder="Image URL"
          value={form.image_url}
          onChange={change}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={change}
        />

        <button type="submit" className="primary-btn">
          {editing ? "Update Property" : "Add Property"}
        </button>

        {editing && (
          <button
            type="button"
            className="cancel-btn"
            onClick={() => {
              setEditing(null);
              setForm(emptyProperty);
              setMessage("");
            }}
          >
            Cancel Edit
          </button>
        )}
      </form>

      <h3>All Properties</h3>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Location</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.map(p => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td>{p.location}</td>
                <td>
                  ₹{Number(p.price).toLocaleString("en-IN")}
                </td>
                <td>
                  <button
                    type="button"
                    onClick={() => edit(p)}
                    className="edit-btn"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => remove(p.id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// ENQUIRY MANAGEMENT
function EnquiryManagement() {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");

  async function load() {
    try {
      const res = await request.get("/enquiries");
      setItems(res.data);
      setMessage("");
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Unable to load enquiries"
      );
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id, status) {
    try {
      await request.put(`/enquiries/${id}`, { status });
      await load();
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Update failed"
      );
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this enquiry?")) return;

    try {
      await request.delete(`/enquiries/${id}`);
      await load();
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Delete failed"
      );
    }
  }

  return (
    <section className="section">
      <h2>Enquiry Management</h2>
      <p>{message}</p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Property</th>
              <th>Message</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.map(e => (
              <tr key={e.id}>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.title}</td>
                <td>{e.message}</td>

                <td>
                  <select
                    value={e.status}
                    onChange={event =>
                      updateStatus(e.id, event.target.value)
                    }
                  >
                    <option>Pending</option>
                    <option>Contacted</option>
                    <option>Closed</option>
                  </select>
                </td>

                <td>
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => remove(e.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {items.length === 0 && <p>No enquiries available.</p>}
    </section>
  );
}

// NOT FOUND
function NotFound() {
  return (
    <section className="section">
      <h2>404 - Page Not Found</h2>
      <Link to="/">Go Home</Link>
    </section>
  );
}

// MAIN APP
export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/properties" element={<Properties />} />
        <Route path="/buy" element={<BuyPage />} />
        <Route path="/rent" element={<RentPage />} />
        <Route path="/commercial" element={<CommercialPage />} />
        <Route path="/sell" element={<SellPage />} />

        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        <Route path="/property/:id" element={<PropertyDetailsPage />} />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/my-enquiries" element={<MyEnquiries />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/properties" element={<PropertyManagement />} />
        <Route path="/admin/enquiries" element={<EnquiryManagement />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer className="footer">
        <h2>Royal Realty.</h2>
        <p>Your trusted partner in finding the perfect property.</p>
        <p>© 2026 Royal Realty. All rights reserved.</p>
      </footer>
    </>
  );
}