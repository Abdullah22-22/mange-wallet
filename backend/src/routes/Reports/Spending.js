import { Router } from "express";
import { getSpending } from "../../controllers/Reports/Spending.js";

const router = Router();

router.get("/spending", getSpending);

export default router;