import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
    userId:{
        type: mongoose.ObjectId,
        ref: "User",
        required: true,
    },
    amount:{
        type: Number,
        required: true,
    },
    type:{
        type: String,
        enum: ["deposit", "withdraw"],
        required: true,
    },
    balanceAfter:{
        type: Number,
        required: true,
    },
    createdAt:{
        type: Date,
        default: Date.now,
    },
})

export const transactionModel = mongoose.model("transaction",transactionSchema)