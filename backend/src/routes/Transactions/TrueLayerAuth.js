import express  from "express";
import { start, callback } from "../../controllers/Transactions/TrueLayerAuth.js";



const router = express.Router();



router.get("/start", start);
router.get("/callback", callback);

export default router