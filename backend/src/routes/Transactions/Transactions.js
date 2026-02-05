import { Router } from "express";
import { listAccounts, getTransactions } from "../../controllers/Transactions/Transactions.js";

const router = Router();

router.get("/accounts", listAccounts);
router.get("/accounts/:accountId/transactions", getTransactions);

export default router;
