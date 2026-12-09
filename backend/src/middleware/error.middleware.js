import { ApiError } from "../utils/ApiError.js";

export const notFound = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};

export const errorHandler = (error, req, res, next) => {
  let statusCode = error.statusCode || 500;

  let message = error.message || "Internal server error";

  let details = error.details || null;

  // MongoDB duplicate key
  if (error.code === 11000) {
    statusCode = 409;
    message = "Resource already exists";
  }

  // MongoDB validation
  if (error.name === "ValidationError") {
    statusCode = 400;
    message = "Database validation failed";
  }

  // Invalid MongoDB ID
  if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID";
  }

  const response = {
    success: false,
    message,
    ...(details && { details }),
  };

  if (process.env.NODE_ENV === "development") {
    response.stack = error.stack;
  }

  console.error(error);

  res.status(statusCode).json(response);
};
