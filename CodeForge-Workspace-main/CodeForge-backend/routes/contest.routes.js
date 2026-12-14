import express from "express";
import {
  getContests,
  getContestBySlug,
  getContestLeaderboard,
} from "../controllers/contest.controller.js";
import { optionalAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", optionalAuth, getContests);
router.get("/:slug", optionalAuth, getContestBySlug);
router.get("/:slug/leaderboard", optionalAuth, getContestLeaderboard);

export default router;
