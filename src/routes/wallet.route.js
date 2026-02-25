import express from "express";
import { getBalance, addBalance } from "../controllers/wallet.controller.js";
import auth from "../middlewares/auth.middleware.js";

const router = express.Router();

// get wallet balance
router.get("/", auth, getBalance);

// add balance (testing/admin)
router.post("/add", auth, addBalance);

export default router;