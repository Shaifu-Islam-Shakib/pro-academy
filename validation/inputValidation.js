import {check} from 'express-validator'
const userInputValidation = [
  check("name")
      .trim()
      .notEmpty()
      .withMessage("Name is missing")
      .isLength({min:5})
      .withMessage("name must have atleast 5 character"),
      
      check("email")
      .trim()
      .notEmpty()
      .withMessage("Email is missing")
      .isEmail()
      .withMessage("Not a valid Email"),
      
      check("password")
      .trim()
      .notEmpty()
      .withMessage("password is missing")
      .isLength({min:8})
      .withMessage("password must have atleast 8 character"),
      
      check('phone')
      .trim()
      .notEmpty()
      .withMessage('Phone is missing')
      .isLength({min:11})
      .withMessage('Phone number must contain 11 digit')
  ]
  const loginInputValidation = [
    check("email")
      .trim()
      .notEmpty()
      .withMessage("Email is missing")
      .isEmail()
      .withMessage("Not a valid Email"),
      
      check("password")
      .trim()
      .notEmpty()
      .withMessage("password is missing")
      .isLength({min:8})
      .withMessage("password must have atleast 8 character")
    ]
    export {userInputValidation,loginInputValidation}