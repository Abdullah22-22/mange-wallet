import express from "express";
import connectDB from "./db/db.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());

app.listen(3000, async () => {
  console.log('Server running on http://localhost:3000');
  await connectDB();
});