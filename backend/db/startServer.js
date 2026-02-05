import mongoose from "mongoose";

export const startServer = async (app) => {
  try {
    const port = 4000;

    const MONGO_URL = "mongodb+srv://appuser:Pass123456@cluster0.14w6m.mongodb.net/manage-wallet?retryWrites=true&w=majority";

    await mongoose.connect(MONGO_URL);
    console.log("Connected to MongoDB Atlas");

    app.listen(port, () => {
      console.log(`Server is listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
  }
};
