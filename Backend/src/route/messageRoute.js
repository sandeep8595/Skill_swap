const express = require('express');
const {authUser} = require('../middleware/auth.middleware')
const {sendMessage, getMessage} = require('../controller/messageController')


const messageRouter = express.Router();


messageRouter.post('/:swapId', authUser, sendMessage)
messageRouter.get('/:swapId', authUser, getMessage)

module.exports = messageRouter;