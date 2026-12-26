const messageModel = require('../models/message.model');
const swapRequestModel = require('../models/swapRequest.model');



async function sendMessage (req,res) {


    try {
        const userId = req.userId;
        const { swapId } = req.params;
        const { text } = req.body;
       console.log("REQ BODY:", req.body);
console.log("REQ PARAMS:", req.params);
console.log("USER ID:", req.userId);

        if (!text || text.trim() === "") {
            return res.status(400).json({
                message: "Message text is required"
            });
        }

        const swap = await swapRequestModel.findById(swapId);
        if (!swap) {
            return res.status(404).json({
                message: "Swap request not found"
            });
        }

        const isParticipant =
            swap.sender.toString() === userId || swap.receiver.toString() === userId;

        if (!isParticipant) {
            return res.status(403).json({
                message: "You are not authorized to access this chat"
            });
        }

        if (swap.status !== "accepted") {
            return res.status(400).json({
                message: "Chat is only available for accepted swap requests"
            });
        }

        const newMessage = await messageModel.create({
            swapId,
            sender: userId,
            text: text.trim()
        });

        await newMessage.populate("sender", "name username avatar");

        return res.status(201).json({
            message: "Message sent successfully",
            chatMessage: newMessage
        });
    } catch (err) {
        console.error("Send Message Error:", err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

async function getMessage(req, res) {
    try {
        const userId = req.userId;
        const { swapId } = req.params;

        const swap = await swapRequestModel.findById(swapId);
        if (!swap) {
            return res.status(404).json({
                message: "Swap request not found"
            });
        }

        const isParticipant =
            swap.sender.toString() === userId || swap.receiver.toString() === userId;

        if (!isParticipant) {
            return res.status(403).json({
                message: "You are not authorized to view this chat"
            });
        }

        const messages = await messageModel
            .find({ swapId })
            .populate("sender", "name username avatar")
            .sort({ createdAt: 1 });

        return res.status(200).json({
            message: "Messages fetched successfully",
            count: messages.length,
            messages
        });
    } catch (err) {
        console.error("Get Messages Error:", err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }

}

module.exports = {sendMessage, getMessage}