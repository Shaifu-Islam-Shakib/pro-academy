import userDetails from '../db/userDB.js'

const user = {}
user.signup = (req, res, next) => {
  userDetails.createUser(req, res, next)
}
user.login = (req, res, next) => {
  userDetails.loginUser(req, res, next)
}
user.protect = (req, res, next) => {
  userDetails.authentication(req, res, next)
}
user.strict = (role) => {
  return (req, res, next) => {
    userDetails.authorization(req, res, next, role)
    // console.log(role)
  }
}
export default user;