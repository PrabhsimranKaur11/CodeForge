import express from "express";
import {
  createSubmission,
  getSubmissions,
} from "../controllers/submission.controller.js";
import protectRoute from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protectRoute, createSubmission);
router.get("/:problemSlug", protectRoute, getSubmissions);

export default router;
