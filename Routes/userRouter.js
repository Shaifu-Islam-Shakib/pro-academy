import express from 'express';
const router = express.Router();
import controller from '../controller/userController.js'
router.param('id',controller.userParam)
router.route('/')
      .get(controller.getAllUser)
      .post(controller.createUser);
router.route('/:id')
      .get(controller.getUser)
      .patch(controller.updateUser)
      .delete(controller.deleteUser);
export default router;