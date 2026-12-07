
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db");

const { auth, adminOnly } = require("./middleware/auth");

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// HOME API
app.get("/", (req, res) => {
  res.send("Royal Realty Management API Running");
});

// REGISTER API
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({
        message: "Enter valid details. Password must be 6 characters."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (name,email,password) VALUES (?,?,?)",
      [name, email, hashedPassword],
      (err, result) => {
        if (err) {
          return res.status(400).json({
            message: err.code === "ER_DUP_ENTRY"
              ? "Email already registered"
              : "Registration failed"
          });
        }

        res.status(201).json({
          message: "Registration successful",
          userId: result.insertId
        });
      }
    );
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// LOGIN API
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, results) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      if (!results.length) {
        return res.status(401).json({
          message: "Invalid email or password"
        });
      }

      const user = results[0];

      const valid = await bcrypt.compare(
        password,
        user.password
      );

      if (!valid) {
        return res.status(401).json({
          message: "Invalid email or password"
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role,
          name: user.name
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        message: "Login successful",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    }
  );
});

// GET ALL PROPERTIES + SEARCH
app.get("/api/properties", (req, res) => {
  const search = `%${req.query.search || ""}%`;

  db.query(
    `SELECT * FROM properties
     WHERE title LIKE ?
     OR location LIKE ?
     OR category LIKE ?
     ORDER BY id DESC`,
    [search, search, search],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      res.json(results);
    }
  );
});

// GET SINGLE PROPERTY
app.get("/api/properties/:id", (req, res) => {
  db.query(
    "SELECT * FROM properties WHERE id = ?",
    [req.params.id],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      if (!results.length) {
        return res.status(404).json({
          message: "Property not found"
        });
      }

      res.json(results[0]);
    }
  );
});

// ADD PROPERTY - ADMIN
app.post("/api/properties", auth, adminOnly, (req, res) => {
  const {
    title,
    location,
    price,
    size,
    category,
    description,
    image_url,
    listing_type
  } = req.body;

  if (!title || !location || !price || !size || !category) {
    return res.status(400).json({
      message: "Please fill all required fields"
    });
  }

  db.query(
    `INSERT INTO properties
    (title, location, price, size, category, description, image_url, listing_type)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      title,
      location,
      price,
      size,
      category,
      description || "",
      image_url || "",
      listing_type || "buy"
    ],
    (err, result) => {
      if (err) {
        console.log("Add Property Error:", err.message);

        return res.status(500).json({
          message: "Property not added"
        });
      }

      res.status(201).json({
        message: "Property added successfully",
        id: result.insertId
      });
    }
  );
});

// UPDATE PROPERTY - ADMIN
app.put("/api/properties/:id", auth, adminOnly, (req, res) => {
  const {
    title,
    location,
    price,
    size,
    category,
    description,
    image_url,
    listing_type
  } = req.body;

  db.query(
    `UPDATE properties SET
    title = ?,
    location = ?,
    price = ?,
    size = ?,
    category = ?,
    description = ?,
    image_url = ?,
    listing_type = ?
    WHERE id = ?`,
    [
      title,
      location,
      price,
      size,
      category,
      description || "",
      image_url || "",
      listing_type || "buy",
      req.params.id
    ],
    (err, result) => {
      if (err) {
        console.log("Update Property Error:", err.message);

        return res.status(500).json({
          message: "Update failed"
        });
      }

      if (!result.affectedRows) {
        return res.status(404).json({
          message: "Property not found"
        });
      }

      res.json({
        message: "Property updated successfully"
      });
    }
  );
});

// DELETE PROPERTY - ADMIN
app.delete("/api/properties/:id", auth, adminOnly, (req, res) => {
  db.query(
    "DELETE FROM properties WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(400).json({
          message: "Cannot delete property. Check existing enquiries."
        });
      }

      if (!result.affectedRows) {
        return res.status(404).json({
          message: "Property not found"
        });
      }

      res.json({
        message: "Property deleted successfully"
      });
    }
  );
});

// SUBMIT PROPERTY ENQUIRY
app.post("/api/enquiries", auth, (req, res) => {
  const { property_id, message } = req.body;

  if (!property_id || !message || !message.trim()) {
    return res.status(400).json({
      message: "Property and enquiry message are required"
    });
  }

  db.query(
    "SELECT id FROM properties WHERE id = ?",
    [property_id],
    (err, properties) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      if (!properties.length) {
        return res.status(404).json({
          message: "Property not found"
        });
      }

      db.query(
        `INSERT INTO enquiries (user_id, property_id, message)
         VALUES (?, ?, ?)`,
        [req.user.id, property_id, message],
        (err, result) => {
          if (err) {
            return res.status(500).json({
              message: "Enquiry submission failed"
            });
          }

          res.status(201).json({
            message: "Enquiry submitted successfully",
            id: result.insertId
          });
        }
      );
    }
  );
});

// MY ENQUIRIES - USER
app.get("/api/my-enquiries", auth, (req, res) => {
  db.query(
    `SELECT e.*, p.title, p.location
     FROM enquiries e
     JOIN properties p ON e.property_id = p.id
     WHERE e.user_id = ?
     ORDER BY e.id DESC`,
    [req.user.id],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      res.json(results);
    }
  );
});

// ALL ENQUIRIES - ADMIN
app.get("/api/enquiries", auth, adminOnly, (req, res) => {
  db.query(
    `SELECT e.*, u.name, u.email, p.title
     FROM enquiries e
     JOIN users u ON e.user_id = u.id
     JOIN properties p ON e.property_id = p.id
     ORDER BY e.id DESC`,
    (err, results) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      res.json(results);
    }
  );
});

// UPDATE ENQUIRY STATUS - ADMIN
app.put("/api/enquiries/:id", auth, adminOnly, (req, res) => {
  const { status } = req.body;

  if (!["Pending", "Contacted", "Closed"].includes(status)) {
    return res.status(400).json({
      message: "Invalid status"
    });
  }

  db.query(
    "UPDATE enquiries SET status = ? WHERE id = ?",
    [status, req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Update failed"
        });
      }

      if (!result.affectedRows) {
        return res.status(404).json({
          message: "Enquiry not found"
        });
      }

      res.json({
        message: "Enquiry status updated"
      });
    }
  );
});

// DELETE ENQUIRY - ADMIN
app.delete("/api/enquiries/:id", auth, adminOnly, (req, res) => {
  db.query(
    "DELETE FROM enquiries WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Delete failed"
        });
      }

      if (!result.affectedRows) {
        return res.status(404).json({
          message: "Enquiry not found"
        });
      }

      res.json({
        message: "Enquiry deleted"
      });
    }
  );
});

// CONTACT FORM API - ROYAL REALTY
app.post("/api/contact", (req, res) => {
  const { name, email, phone, message } = req.body;

  if (
    !name?.trim() ||
    !email?.trim() ||
    !message?.trim()
  ) {
    return res.status(400).json({
      message: "Name, email and message are required"
    });
  }

  db.query(
    `INSERT INTO contact_messages
    (name, email, phone, message)
    VALUES (?, ?, ?, ?)`,
    [
      name.trim(),
      email.trim(),
      phone ? phone.trim() : "",
      message.trim()
    ],
    (err, result) => {
      if (err) {
        console.log("Contact Form Error:", err.message);

        return res.status(500).json({
          message: "Message could not be saved"
        });
      }

      res.status(201).json({
        message: "Your message has been sent successfully!",
        id: result.insertId
      });
    }
  );
});

// START SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Royal Realty server running on http://localhost:${PORT}`);
});
