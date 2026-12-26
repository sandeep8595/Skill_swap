const express = require('express');
const authController = require('../controller/auth.controller')
const authMiddleware = require('../middleware/auth.middleware')

const router = express.Router();

router.post('/register',authController.userRegister)
router.post('/login', authController.userLogin)
router.post('/logout', authMiddleware.authUser, authController.userLogOut)


module.exports = router;