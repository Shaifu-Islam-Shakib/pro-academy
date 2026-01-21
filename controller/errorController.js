import CustomError from '../utils/CustomError.js'
import mongoDbValidatorErrorHandler from '../errorHandling/mongoDBValidatorErrorHandling.js'
const productionError = (res, err) => {
  
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message
    })
  } else {
    res.status(500).json({
      status: 'error',
      message: "Something went wrong.Please try again"
    })
  }
};

const developmentError = (res, err) => {
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    stack: err.stack,
    error: err
  })
};
const handleJwtExpiredError = (err) => {
  return new CustomError('JWT token has expired,please login again',401)
}
const handleJwtError = (err) =>{
  return new CustomError('Invalid token.Please provide a valid token or login again',401)
}
const globalErrorControler = (err, req, res, next) => {
  
  err.statusCode = err.statusCode || 500
  err.status = err.status || 'error'
  if (process.env.NODE_ENV === 'production') {
    
    if (err.code === 11000) {
      err = mongoDbValidatorErrorHandler.duplicateKeyErrorHandler(err)
    }
    if (err.name === 'ValidationError') {
      err = mongoDbValidatorErrorHandler.ValidationErrorHandler(err)
    }
    if (err.name === 'TokenExpiredError') {
      err = handleJwtExpiredError(err)
    }
    if (err.name === 'JsonWebTokenError') {
      err = handleJwtError(err)
    }
    productionError(res, err)
  } else {
    developmentError(res, err)
  }
}
export { globalErrorControler }