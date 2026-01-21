import { Schema, model } from 'mongoose'
import bcrypt from 'bcryptjs'
import passwordInstance from '../instance/passwordInstance.js'
import validator from 'validator'
import crypto from 'crypto'
const userSchema = new Schema({
  id: {
    type: String,
    required: [true, 'ID is required'],
    unique: true
  },
  name: {
    type: String,
    required: [true, 'User name is required'],
    trim: true
  },
  username: {
    type: String,
    required: [true, 'User name must be provide'],
    lowercase: true,
    trim: true,
    unique:true
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    validate: [validator.isEmail, 'Please provide a vaild email'],
    lowercase: true,
    unique: true
  },
  photo: {
    type: String,
    required: [true, 'Photo is required']
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    trim: true
  },
  gender: {
    type: String,
    trim: true,
    lowercase: true,
    required: [true, 'Gender is requied']
  },
  phone: {
    type: String,
    required: [true, 'Phone Number is required'],
    maxlength: 11,
    minlength: 11,
    unique:true
  },
  password: {
    type: String,
    required: [true, 'Please Enter a password'],
    minlength: [8, 'Password should contain atleast 8 digit'],
    select: false
  },
  confirmPassword: {
    type: String,
    required: [true, 'Please Enter confirm password'],
    validate: {
      validator: function (value) {
        return value === this.password
      },
      message: 'Password did not match'
    }
  },
  role:{
    type:String,
    enum:{
      values:['user','admin'],
      message:"role should be provided with either user or admin"
    },
    default:'user',
  },
  passwordChangedAt:Date,
  passwordResetToken:String,
  resetTokenExpiry:Date,
  active:{
    type:Boolean,
    default:true,
    select:false
  }
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  
  if (!this.isModified("password")) {
    return next()
  }

  //encrypt the password
  this.password = await bcrypt.hash(this.password, 8)
  this.confirmPassword = undefined
  next()
})

userSchema.pre(/^find/,function (next) {
  this.find({active:{$ne:false}})
  next()
})
//instance method
userSchema.methods.comparePassword = async function (password,encryptedPassword) {
return await bcrypt.compare(password,encryptedPassword)
}
userSchema.methods.isPasswordChanged =  function (expireTimeStamp) {
  if (this.passwordChangedAt) {
    const pasrePasswordChangedAt =  parseInt(this.passwordChangedAt.getTime() / 1000,10)
    
    return expireTimeStamp < pasrePasswordChangedAt
  }
 return false;
}
userSchema.methods.resetPasswordToken = async function () {
  const resetToken = crypto.randomBytes(32).toString('hex')
  this.passwordResetToken = crypto.createHash('sha256').update(resetToken).digest('hex')
  this.resetTokenExpiry = Date.now() + 10 * 60 * 1000
  
  return resetToken;
}
const User = new model('User', userSchema)
export default User;