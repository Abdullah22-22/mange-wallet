import mongoose from "mongoose";

const SelectedAccountSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            require: true,
            index: true,
        },
        provider: {
            type: String,
            enum: ["truelayer", "mock"],
            require: true,
        },
        accountId: {
            type: String,
            require: true,
        },
        displayName: {
            type: String,
            require: true,
        },
        currency: {
            type: String,
            require: true,
        },
    },
    { timestamps: true }

);

SelectedAccountSchema.index({ userId: 1 }, { unique: true });

const SelectedAccount = mongoose.model("SelectedAccount", SelectedAccountSchema);

export default SelectedAccount;
