export class HttpError extends Error {
  constructor(statusCode, message, details) {
    super(message);
    this.name = 'HttpError';
    this.statusCode = statusCode ?? 500;
    if (details) {
      this.details = details;
    }
  }
}

export function assert(condition, statusCode, message, details) {
  if (!condition) {
    throw new HttpError(statusCode, message, details);
  }
}


