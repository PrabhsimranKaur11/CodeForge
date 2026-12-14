import express from "express";
import {
  getDiscussions,
  getDiscussionById,
  createDiscussion,
  upvoteDiscussion,
} from "../controllers/discussion.controller.js";
import protectRoute, { optionalAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", optionalAuth, getDiscussions);
router.get("/:id", optionalAuth, getDiscussionById);
router.post("/", protectRoute, createDiscussion);
router.post("/:id/upvote", protectRoute, upvoteDiscussion);

export default router;
