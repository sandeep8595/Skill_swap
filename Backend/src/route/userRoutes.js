const express = require('express');
const userController = require('../controller/userController')
const middleware = require('../middleware/auth.middleware')

const router = express.Router()

router.get('/profile', middleware.authUser, userController.getMyProfile);
router.patch('/profile', middleware.authUser, userController.updateMyProfile);
router.get('/explore', middleware.authUser, userController.getAllUsers)


module.exports = router;











