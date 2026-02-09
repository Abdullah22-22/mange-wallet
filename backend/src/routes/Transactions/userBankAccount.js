import { Router } from "express";
import {
    CreatBankStatment,
    getBankStatments,
    createMockStatement
} from "../../controllers/Transactions/userBankAccount.js";

const router = Router();
router.post("/mock/statement", createMockStatement);
router.post("/transactions", CreatBankStatment);
router.get("/transactions", getBankStatments);



export default router;