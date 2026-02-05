import express from "express";
import { startServer } from "./db/startServer.js";

const app = express();
app.use(express.json());

startServer(app);
