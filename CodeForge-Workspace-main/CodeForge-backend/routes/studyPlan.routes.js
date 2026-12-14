import express from "express";
import {
  getStudyPlans,
  getStudyPlanBySlug,
} from "../controllers/studyPlan.controller.js";

const router = express.Router();

router.get("/", getStudyPlans);
router.get("/:slug", getStudyPlanBySlug);

export default router;
