import express from "express";
import { start, callback, getAccounts } from "../../../controllers/Transactions/truelayer/TrueLayerAuth.js";
import { protect } from "../../../Middleware/authe.js";

const router = express.Router();

router.get("/start", protect, start);
router.get("/callback", callback);
router.get("/accounts", protect, getAccounts);

export default router;