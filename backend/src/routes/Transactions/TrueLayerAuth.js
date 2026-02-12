import express  from "express";
import { start, callback } from "../../controllers/Transactions/TrueLayerAuth.js";
import {listAccounts} from "../../controllers/Transactions/Transactions.js"
const router = express.Router();



router.get("/start", start);
router.get("/callback", callback);
router.get("/accounts", listAccounts);

export default router