const swapRequestModel = require('../models/swapRequest.model');
const userModel = require('../models/auth.model')




async function sendSwapRequest(req, res) {
    try {
        const senderId = req.userId;
        const { receiver, requestType = "swap", skillOffered = "", skillRequested, message = "" } = req.body;


        if (!receiver || !skillRequested || skillRequested.trim() === "") {
            return res.status(400).json({
                message: "Receiver and skillRequested are required"
            });
        }

        if (!["swap", "learn"].includes(requestType)) {
            return res.status(400).json({
                message: "Invalid requestType. Must be 'swap' or 'learn'"
            });
        }

        if (requestType === "swap" && skillOffered.trim() === "") {
            return res.status(400).json({
                message: "skillOffered is required when requestType is 'swap'"
            });
        }

        if (receiver === senderId) {
            return res.status(400).json({
                message: "You cannot send a request to yourself"
            });
        }

        const receiverUser = await userModel.findById(receiver);
        if (!receiverUser) {
            return res.status(404).json({
                message: "Receiver user not found"
            });
        }

        const existingPending = await swapRequestModel.findOne({
            sender: senderId,
            receiver: receiver,
            status: "pending"
        });

        if (existingPending) {
            return res.status(409).json({
                message: "You already have a pending request with this user"
            });
        }

        const newRequest = await swapRequestModel.create({
            sender: senderId,
            receiver,
            requestType,
            skillOffered: requestType === "learn" ? "" : skillOffered.trim(),
            skillRequested: skillRequested.trim(),
            message: message.trim()
        });

        return res.status(201).json({
            message: "Request sent successfully",
            swapRequest: newRequest
        });
    } catch (err) {
        console.error("Send Swap Request Error:", err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

async function getMySwaps(req, res) {
    try {
        const userId = req.userId;

        const [sentRequests, receivedRequests] = await Promise.all([
            swapRequestModel
                .find({ sender: userId })
                .populate("receiver", "name username avatar location skillsOffered")
                .sort({ createdAt: -1 }),
            swapRequestModel
                .find({ receiver: userId })
                .populate("sender", "name username avatar location skillsOffered")
                .sort({ createdAt: -1 })
        ]);

        return res.status(200).json({
            message: "Swap requests fetched successfully",
            sentRequests,
            receivedRequests
        });
    } catch (err) {
        console.error("Get My Swaps Error:", err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

async function respondToSwap(req, res) {
    try {
        const userId = req.userId;
        const { id } = req.params;
        const { status } = req.body;

        if (!["accepted", "rejected", "cancelled"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status. Allowed: 'accepted', 'rejected', or 'cancelled'"
            });
        }

        const swapRequest = await swapRequestModel.findById(id);
        if (!swapRequest) {
            return res.status(404).json({
                message: "Swap request not found"
            });
        }

        if (swapRequest.status !== "pending") {
            return res.status(400).json({
                message: `Cannot change status because request is already ${swapRequest.status}`
            });
        }

        if (["accepted", "rejected"].includes(status)) {
            if (swapRequest.receiver.toString() !== userId) {
                return res.status(403).json({
                    message: "Only the receiver can accept or reject this request"
                });
            }
        }

        if (status === "cancelled") {
            if (swapRequest.sender.toString() !== userId) {
                return res.status(403).json({
                    message: "Only the sender can cancel this request"
                });
            }
        }

        swapRequest.status = status;
        await swapRequest.save();

        return res.status(200).json({
            message: `Request ${status} successfully`,
            swapRequest
        });
    } catch (err) {
        console.error("Respond To Swap Error:", err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}





module.exports = {sendSwapRequest,getMySwaps,respondToSwap}