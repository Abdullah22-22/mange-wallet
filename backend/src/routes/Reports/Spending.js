import { Router } from "express";
import { getLocalSpending } from "../../controllers/Reports/LocalSpending.js";
const router = Router();

router.get("/spending", getLocalSpending);

export default router;



