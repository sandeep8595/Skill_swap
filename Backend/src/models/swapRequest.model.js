const mongoose = require('mongoose');

const swapRequestSchema = mongoose.Schema(
    {
        sender: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        receiver: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        requestType: {
            type: String,
            enum: ["swap", "learn"],
            default: "swap",
        },
        skillOffered: {
            type: String,
            trim: true,
            default: "", 
        },
        skillRequested: {
            type: String,
            required: true,
            trim: true,
        },
        message: {
            type: String,
            trim: true,
            default: "",
        },
        status: {
            type: String,
            enum: ["pending", "accepted", "rejected", "cancelled"],
            default: "pending",
        },
    },
    {
        timestamps: true,
    }

);

const swapRequestModel = mongoose.model("swapRequest" , swapRequestSchema);

module.exports = swapRequestModel;
