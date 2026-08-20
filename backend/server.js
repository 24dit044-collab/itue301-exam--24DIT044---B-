require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./db");
const requestLogger = require("./middleware/requestLogger");
const errorHandler = require("./middleware/errorHandler");
const apiRoutes = require("./routes/apiRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB (Task 5). Safe to run even if MONGO_URI is not set yet;
// the in-memory routes from Task 3/4 will still work.
connectDB();

// Core middleware
app.use(cors());
app.use(express.json());

// Custom request logger middleware - applied globally
app.use(requestLogger);

// Health check
app.get("/", (req, res) => {
  res.status(200).json({ message: "Library Book Management System API is running." });
});

// Task 3 / Task 4 routes: /api/v1/books, /api/v1/borrowings
app.use("/api/v1", apiRoutes);

// 404 handler for unknown routes
app.use((req, res, next) => {
  const err = new Error(`Route not found: ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
});

// Global error-handling middleware - MUST be last
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
