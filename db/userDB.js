import User from '../model/user.model.js'
import jwt from 'jsonwebtoken'
import CustomError from '../utils/CustomError.js'
import util from 'util'
/*Dependencies*/
//core and package module
import crypto from 'crypto'

//custom module
import sendEmail from '../utils/email.js'
import asyncErrorHandler from '../errorHandling/asyncErrorHandler.js'

//generate jwt token
const signToken = email => {
  return jwt.sign({ email }, process.env.SECRET_STR, {
    expiresIn: process.env.EXPIRE_TOKEN
  })
}

//send response
const sendResponse = (user, statusCode, res) => {
  const token = signToken(user.email)
  res.status(statusCode).json({
    status: "success",
    token,
    data: { user }
  })
}
const filterbody = (obj,...allowedField) =>{
  const newObj = {}
  Object.keys(obj).forEach(field => {
    
    if(allowedField.includes(field)){
      newObj[field] = obj[field]
    }
  })
  return newObj
}
const userDetails = {}

/*create User*/

userDetails.createUser = asyncErrorHandler(async (req, res) => {
  const user = await User.create(req.body)
  console.log(user)
  const response = Object.assign({}, user)
  console.log("this is response: ", response)
  delete response.password

  // send response
  sendResponse(user, 201, res)
});

/*login User*/

userDetails.loginUser = asyncErrorHandler(async (req, res, next) => {
  console.log(req.body)
  const { email, password } = req.body
  if (!email || !password) {
    const error = new CustomError("Please provide Email and password for login", 404)
    return next(error)
  }
  const user = await User.findOne({ email }).select("+password")
  //const isMatch = await user.comparePassword(password,user.password)

  if (!user || !(await user.comparePassword(password, user.password))) {
    const error = new CustomError('Invalid passwordor email', 400)
    return next(error)
  }
  const token = signToken(user.email)
  res.status(200).json({
    status: "success",
    token
  })
})

/*vaidate User */

userDetails.authentication = asyncErrorHandler(async (req, res, next) => {
  //read the token & check if exist
  const testToken = req.headers.authorization

  let token;
  if (testToken && testToken.startsWith("Bearer")) {
    token = testToken.split(' ')[1];
  }
  //  console.log(testToken.startsWith("Bearer"))
  //console.log(testToken)
  if (!token) {
    return next(new CustomError('You are not logged in'), 400)
  }
  //validate the token 

  // jwt.verify() is an asynchronous function but doesnt return Promise...so make that function as a promise we have to use util library..util.promisify(argument) => the argument must be a function then it has to be called with argument
  const decodeToken = await util.promisify(jwt.verify)(token, process.env.SECRET_STR);
  // if user exist
  const user = await User.findOne({ email: decodeToken.email });
  if (!user) {
    const error = new CustomError('User doesnt exit', 401);
    return next(error);
  }
  //if the user change password after the taken token
  // console.log(user.isPasswordChanged(decodeToken.iat))
  if (user.isPasswordChanged(decodeToken.iat)) {
    const err = new CustomError('password has chaged after the token received,please login again', 401);
    return next(err);
  }

  //allow the user to.access the router
  req.user = user;
  next();
});
userDetails.authorization = asyncErrorHandler(async (req, res, next, role) => {
  if (role === 'admin') {
    if (req.user.role !== role) {
      const err = new CustomError('You havent access to perform this action', 403);
      return next(err);
    }
  } else {
    return next(new CustomError('Only Admin have the access to perform the action'), 403);
  }
  next();
});

/*Forgot Password*/

userDetails.forgotPassword = asyncErrorHandler(async (req, res, next) => {
  // check the user if exist
  const user = await User.findOne({ email: req.body.email })
  console.log(user);
  if (!user) {
    // return next(new CustomError('the user with that email is not found',401))
    const error = new CustomError('the user with that email is not found', 401);
    return next(error);
  }

  //generate token
  const resetToken = await user.resetPasswordToken();

  await user.save({ validateBeforeSave: false });


  //send token to the user email
  const resetUrl = `${req.protocol}://${req.get('host')}/api/v1/users/resetpassword/${resetToken}`;
  const message = `We have received a password request.Please use the below link to reset the password \n\n ${resetUrl}\n\nThis link will expire in 10 minutes`;
  console.log(resetUrl);
  try {
    await sendEmail({
      email: user.email,
      subject: "Reset password request received",
      message: message
    });
    res.status(200).json({
      status: "success",
      message: "reset password link send to the email"
    });
  } catch (e) {
    user.passwordResetToken = undefined;
    user.resetTokenExpiry = undefined;
    user.save({ validateBeforeSave: false });
    return next(new CustomError('there was an error in sending reset password email'));
  }

});

/**Reset Password*/

userDetails.passwordReset = asyncErrorHandler(async (req, res, next) => {
  const token = crypto.createHash('sha256').update(req.params.token).digest('hex');
  const user = await User.findOne({ passwordResetToken: token, resetTokenExpiry: { $gt: Date.now() } });
  if (!user) {
    const err = new CustomError("Invalud token or has expired", 403);
    return next(err);
  }
  //setting new password
  user.password = req.body.password;
  user.confirmPassword = req.body.confirmPassword;
  user.passwordResetToken = undefined;
  user.resetTokenExpiry = undefined;
  user.passwordChangedAt = Date.now();
  await user.save();
  const loginToken = signToken(user.email);
  res.status(200).json({
    status: "success",
    token
  });
});

/*Update Password*/
userDetails.passwordUpdate = asyncErrorHandler(async (req, res, next) => {
  //get the current user data from database
  const user = await User.findOne({ email: req.user.email }).select('+password');

  // check if the supplied old password is correct
  if (!(await user.comparePassword(req.body.oldPassword, user.password))) {
    const error = new CustomError('the password is not match', 402);
    return next(error);
  }

  // if the old password is correct, update the password with new value
  user.password = req.body.newPassword;
  user.confirmPassword = req.body.confirmPassword;
  user.passwordChangedAt = Date.now();
  const token = signToken(user.email);
  await user.save();
  res.send("success");
})

userDetails.updateUser = asyncErrorHandler(async (req, res, next) => {

//check if password | confirm passwors exist
if (req.body.password || req.body.confirmPassword) {
  const err = new CustomError('You can not update password in this link', 400)
  return next(err)
}
const filerObj = filterbody(req.body,'name','email')
const user = await User.findOneAndUpdate({email:req.user.email},filerObj,{
  new:true
})
rs.status(201).json({
  status:"sucess",
  data:{
    user
  }
})
})
userDetails.deleteUser = asyncErrorHandler((async (req,res,next) =>{
  //delete the account
  const user = await User.findOneAndUpdate({email:req.user.email},{active:false})
  if (!user){
    const error = new CustomError('User not found',400)
    return next(error)
  }
  res.status(201).json({
    status:"success",
    data:null
  })
  
}))


export default userDetails