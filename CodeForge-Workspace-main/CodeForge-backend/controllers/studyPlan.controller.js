import StudyPlan from "../models/StudyPlan.js";

// GET /api/study-plans
export const getStudyPlans = async (req, res) => {
  try {
    const studyPlans = await StudyPlan.find().sort({ createdAt: 1 });
    res.status(200).json({ studyPlans });
  } catch (error) {
    console.error("GetStudyPlans error:", error.message);
    res.status(500).json({ message: "Failed to fetch study plans", error: error.message });
  }
};

// GET /api/study-plans/:slug
export const getStudyPlanBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const studyPlan = await StudyPlan.findOne({ slug });
    if (!studyPlan) {
      return res.status(404).json({ message: `Study Plan '${slug}' not found` });
    }
    res.status(200).json({ studyPlan });
  } catch (error) {
    console.error("GetStudyPlanBySlug error:", error.message);
    res.status(500).json({ message: "Error fetching study plan", error: error.message });
  }
};
