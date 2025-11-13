import { HttpError } from '../utils/httpError.js';

// eslint-disable-next-line no-unused-vars
export default function errorHandler(err, req, res, next) {
  console.error('Global Error Handler:', err);  // Log for debugging

  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.details && { details: err.details }),  // Optional details
    });
  }

  // Default handling for other errors (e.g., 500 Internal Server Error)
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
  });
}
