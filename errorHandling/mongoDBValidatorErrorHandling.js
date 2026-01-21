import CustomError from '../utils/CustomError.js'
const mongoDbValidatorErrorHandler ={}

mongoDbValidatorErrorHandler.duplicateKeyErrorHandler = (err) => {
  const values = Object.values(err.keyValue)
  const keys = Object.keys(err.keyValue)
  const msg = `There is ${keys}: ${values} already exist.Please use another ${keys}`
  return new CustomError(msg, 400)
};
mongoDbValidatorErrorHandler.ValidationErrorHandler = (err) => {
  const values = Object.values(err.errors).map(value => {
    return value.message
  })
  const msg = values.join('. ')
  return new CustomError(msg, 400)
}
export default mongoDbValidatorErrorHandler