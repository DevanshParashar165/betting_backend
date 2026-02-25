import express from "express";
import { createMatch, closeMatch } from "../controllers/match.controller.js";
import auth from "../middlewares/auth.middleware.js";

const router = express.Router();

// admin create match
router.post("/", auth, createMatch);

// admin close match
router.patch("/:matchId/close", auth, closeMatch);

export default router;