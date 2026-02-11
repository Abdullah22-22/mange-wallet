import mongoose from "mongoose";


const MockTransactionSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            require: true
        },
        accountId: {
            type: String,
            require: true
        },
        occurredAt: {
            type: Date,
            default: Date.now
        },
        currency: {
            type: String,
            default: "EUR"
        },
        amount: {
            type: Number,
            default: ""
        },
        description: {
            type: String,
            default: ""
        },
        category: {
            type: String,
            enum: ["food", "transport", "entertainment", "subscriptions"],
            default: "entertainment",
        },
        necessity: {
            type: String,
            default: "unknown"
        },
        source: {
            type: String,
            default: "mock"
        },
        tags: {
            type: [String],
            default: []
        },

    },
    { timestamps: true }

);

export default mongoose.model("MockTransaction", MockTransactionSchema)
