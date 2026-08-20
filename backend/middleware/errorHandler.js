// Global error-handling middleware.
// Must be registered LAST, after all routes.
// Returns a structured JSON response instead of exposing the raw error stack.
function errorHandler(err, req, res, next) {
  console.error("Error caught by errorHandler:", err.message);

  // Mongoose validation errors get a friendlier structure
  if (err.name === "ValidationError") {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: details,
    });
  }

  // Mongoose duplicate key error (e.g. unique isbn/email)
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: "Duplicate value for a unique field",
      field: Object.keys(err.keyValue || {}),
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? "Internal server error" : err.message,
  });
}

module.exports = errorHandler;
