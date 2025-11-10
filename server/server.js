require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./config/database");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Test database connection
db.getConnection((err, connection) => {
  if (err) {
    console.error("Error connecting to database:", err.message);
  } else {
    console.log("Database connected successfully");
    connection.release();
  }
});

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Cattleya API" });
});

const poolsRoutes = require("./routes/poolsRoutes");
app.use("/api/pools", poolsRoutes);

// Import routes (uncomment as you create them)
// const userRoutes = require('./routes/userRoutes');
// app.use('/api/users', userRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
