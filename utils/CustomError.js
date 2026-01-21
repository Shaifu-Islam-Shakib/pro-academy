class CustomError extends Error {
  constructor(msg, statusCode) {
    super(msg);
    this.statusCode = statusCode;
    this.status = statusCode >= 400 && statusCode < 500 ? 'Fail' : 'Error';
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}
export default CustomError;