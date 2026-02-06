
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const mongodbUrl = process.env.mongodbUrl;

const connectDB = async (option = {}) => {
  try {
    await mongoose.connect(mongodbUrl, option);
    console.log("db is connected successfully");

    mongoose.connection.on("error", (error) => {
      console.log("error", "db connection error", error);
    });
  } catch (error) {
    console.log("error", "db is not connected", error);
  }
};

export default connectDB;
