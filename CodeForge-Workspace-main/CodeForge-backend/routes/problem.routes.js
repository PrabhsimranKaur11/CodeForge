import express from "express";
import {
  getProblems,
  getProblemBySlug,
  toggleBookmark,
  toggleSolved,
} from "../controllers/problem.controller.js";
import protectRoute, { optionalAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", optionalAuth, getProblems);
router.get("/:slug", optionalAuth, getProblemBySlug);
router.post("/:slug/bookmark", protectRoute, toggleBookmark);
router.post("/:slug/toggle-solved", protectRoute, toggleSolved);

export default router;
