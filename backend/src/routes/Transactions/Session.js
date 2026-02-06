import express from "express";
import { selectAccount } from "../../controllers/Transactions/Session.js";


const router = express.Router();


router.post("/select-account", selectAccount);


export default router;