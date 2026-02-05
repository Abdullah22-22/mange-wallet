import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import express from "express";

import { startServer } from "./config/startServer.js";
import truelayerRoutes from "./routes/Transactions/Transactions.js";
import MockPurchase from "./routes/Transactions/MockCard.js";
import trueLayerAuthRoutes from "./routes/Auth/TrueLayerAuth.js"
import spendingRoutes from "./routes/Reports/Spending.js";
import sessionRoutes from "./routes/Auth/Session.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.join(__dirname, ".env");
dotenv.config({ path: envPath });


const app = express();
app.use(express.json());

app.use("/api/tl", truelayerRoutes);
app.use("/api/mock-card", MockPurchase);
app.use("/api/tl", trueLayerAuthRoutes);
app.use("/api/reports", spendingRoutes);
app.use("/api/session", sessionRoutes);

startServer(app);
