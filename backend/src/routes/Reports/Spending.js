import { Router } from "express";
import { getSpendingDashboard } from "../../controllers/Reports/LocalSpending.js";
import { protect } from "../../Middleware/authe.js";
const router = Router();

router.get("/spending", protect, getSpendingDashboard);

export default router;



