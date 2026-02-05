import express from "express";
import { selectAccount } from "../../controllers/Auth/Session.js";


const router = express.Router();


router.post("/select-account", selectAccount);


export default router;