const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
    {
        swapId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SwapRequest",
            required: true,
        },
        sender: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        text: {
            type: String,
            required: true,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
)

const messageModel = mongoose.model('Message', messageSchema);

module.exports = messageModel;
