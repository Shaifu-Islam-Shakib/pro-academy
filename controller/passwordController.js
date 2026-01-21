import userDetails from '../db/userDB.js'
import asyncErrorHandler from '../errorHandling/asyncErrorHandler.js'

const passwordFunctionality = {}
passwordFunctionality.forgotPassword = (req,res,next) =>{
  userDetails.forgotPassword(req,res,next)
}
passwordFunctionality.resetPassword = (req,res,next) =>{
  userDetails.passwordReset(req,res,next)
}
passwordFunctionality.updatePassword = (req,res,next) => {
  userDetails.passwordUpdate(req,res,next)
}
passwordFunctionality.updateUser = (req,res,next) => {
  userDetails.updateUser(req,res,next)
}
passwordFunctionality.deleteUser = (req,res,next) => {
  userDetails.deleteUser(req,res,next)
}


export default passwordFunctionality