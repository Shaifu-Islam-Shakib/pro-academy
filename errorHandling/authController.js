import userDetails from '../db/userDB.js'

const user = {}
user.signup = (req,res) => {
  userDetails.createUser(req,res)
}
export default user;