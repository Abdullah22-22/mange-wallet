import dotenv from "dotenv";
import express from "express";
import rateLimit from "express-rate-limit";
import connectDB from "./db/connectDB.js";
import trueLayerAuthRoutes from "./routes/Transactions/TrueLayerAuth.js"
import spendingRoutes from "./routes/Reports/Spending.js";
import sessionRoutes from "./routes/Transactions/Session.js";
import bankAccountRoutes from "./routes/Transactions/userBankAccount.js"
import userRouter from "./routes/Auth/userRouter.js";
import cookieParser from "cookie-parser";
dotenv.config();
const PORT = process.env.PORT || 3000;
const app = express();

// Rate Limiter
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 100,
  message: "Too many requests, please try again later",
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(limiter);


app.use("/api/tl", trueLayerAuthRoutes);
app.use("/api/reports", spendingRoutes);
app.use("/api/session", sessionRoutes);
app.use("/api/bank", bankAccountRoutes);
app.use("/api/users",userRouter);



app.listen(PORT, async () => {
  try {
    await connectDB();
    console.log(`Server running on http://localhost:${PORT}`);
  } catch (error) {
    console.error("Failed to start server:", error.message);
  }
});
