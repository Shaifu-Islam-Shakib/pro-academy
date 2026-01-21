import express from 'express';
import { createUser,loginUser} from '../controller/testController.js'
import  {userInputValidation,loginInputValidation} from '../validation/inputValidation.js';
import errorHandling from '../errorHandling/validationError.js'
const router = express.Router()
router.route('/')
      .post(
      userInputValidation,
      errorHandling,
        createUser)
router.route('/login')
      .post(
        loginInputValidation,
        errorHandling,
        loginUser)
export default router;