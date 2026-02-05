import mongoose from "mongoose";

export const startServer = async (app) => {
  try {
    const PORT = process.env.PORT || 4001;

    // Local MongoDB (Development)
    const MONGO_URL =
      process.env.MONGO_URL ||
      "mongodb://localhost:27017/manage-wallet";

    /*
    MongoDB Atlas 
    const MONGO_URL =
      "mongodb+srv://appuser:Pass123456@cluster0.14w6m.mongodb.net/manage-wallet?retryWrites=true&w=majority";
    */

    await mongoose.connect(MONGO_URL);
    console.log("Connected to MongoDB (Local)");

    app.listen(PORT, () => {
      console.log(`Server is listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
  }
};
