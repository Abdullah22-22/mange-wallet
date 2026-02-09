import { Router } from "express";
import {
    CreatBankStatment,
    getBankStatments,
    getTransactionById,
} from "../../controllers/Transactions/userBankAccount.js";

const router = Router();

router.post("/transactions", CreatBankStatment);
router.get("/transactions", getBankStatments);
router.get("/transactions/:id", getTransactionById);


export default router;