import { Router } from "express";
import { MockPurchase } from "../../controllers/Transactions/MockCard.js";

const router = Router();
router.post("/purchase", MockPurchase);

export default router;
