import express from "express";
import { placeBet, getMyBets } from "../controllers/bet.controller.js";
import auth from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", auth, placeBet);
router.get("/me", auth, getMyBets);

export default router;