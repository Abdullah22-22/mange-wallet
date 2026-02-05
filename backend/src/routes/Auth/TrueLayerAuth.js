import express  from "express";
import { start, callback } from "../../controllers/Auth/TrueLayerAuth.js";



const router = express.Router();



router.get("/start", start);
router.get("/callback", callback);

export default router