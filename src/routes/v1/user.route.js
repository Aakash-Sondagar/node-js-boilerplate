const express = require('express');
const userController = require('../../controllers/user.controller');
const validate = require('../../middlewares/validate');
const userValidation = require('../../validations/user.validation');

const router = express.Router();

router
  .route('/')
  .post(validate(userValidation.createUser), userController.createUser); // POST /v1/users

router
  .route('/:userId')
  .get(validate(userValidation.getUser), userController.getUser)      // GET /v1/users/:userId
  .patch(validate(userValidation.updateUser), userController.updateUser) // PATCH /v1/users/:userId
  .delete(validate(userValidation.deleteUser), userController.deleteUser); // DELETE /v1/users/:userId

module.exports = router;