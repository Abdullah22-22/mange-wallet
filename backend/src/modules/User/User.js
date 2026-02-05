import mongoose from "mongoose";


const UserSchema = new mongoose.Schema(
    {
        status: {
            Type: String,
            enum: ["default", "active"],
            require: true,
        },
        email: {
            type: String,
            unique: true,
            sparsesparse: true,
            lowercase: true,
            trim: true,
        },
        phoneNumber: {
            type: String,
            unique: true,
            sparse: true,
            trim: true,
        },
        passwordHash: {
            type: String,
        },
        name: {
            type: String,
            trim: true,
        },
    },
    {
        timestamps: true,
    }

);

const User = mongoose.model("User", UserSchema);

export default User;