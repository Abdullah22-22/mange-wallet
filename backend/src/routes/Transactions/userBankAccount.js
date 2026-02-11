import { Router } from "express";
import {
    CreatBankStatment,
    getBankStatments,
    createMockStatement,
    createMockCard,
    getBankAccoun
} from "../../controllers/Transactions/userBankAccount.js";

const router = Router();
router.post("/mock/statement", createMockStatement);
router.post("/transactions", CreatBankStatment);
router.get("/transactions", getBankStatments);
router.post("/account", createMockCard);
router.get("/account", getBankAccoun);



export default router;