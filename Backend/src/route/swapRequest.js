const express = require('express');
// const swapController = require('../controller/swapController')
const {authUser} = require('../middleware/auth.middleware')
const {sendSwapRequest,getMySwaps,respondToSwap} = require('../controller/swapController')


const swapRouter = express.Router();



swapRouter.post('/send', authUser, sendSwapRequest)
swapRouter.get('/my-requests', authUser, getMySwaps)
swapRouter.patch('/:id/status', authUser, respondToSwap)

module.exports = swapRouter;