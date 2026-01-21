import express from 'express';
import user from '../controller/authController.js'
import passwordFunctionality from '../controller/passwordController.js'

const router = express.Router()
router.route('/signup')
  .post(user.signup)
router.route('/login')
  .post(user.login)
router.route('/forgotpassword')
  .post(passwordFunctionality.forgotPassword)
router.route('/resetpassword/:token')
  .patch(passwordFunctionality.resetPassword)
router.route('/updatepassword')
  .patch(user.protect, passwordFunctionality.updatePassword)
router.route('/updateuser')
  .patch(
    user.protect,
    passwordFunctionality.updateUser
    )
router.route('/deleteuser')
  .delete(
    user.protect,
  passwordFunctionality.deleteUser
  )

export default router;