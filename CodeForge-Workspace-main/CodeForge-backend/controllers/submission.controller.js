import Submission from "../models/Submission.js";
import SolvedProblem from "../models/SolvedProblem.js";
import User from "../models/User.js";

// POST /api/submissions
export const createSubmission = async (req, res) => {
  try {
    const { problemSlug, code, language, verdict, runtime, memory, testResults } = req.body;

    if (!problemSlug || !code || !language) {
      return res.status(400).json({ message: "problemSlug, code, and language are required" });
    }

    const submission = await Submission.create({
      userId: req.user._id,
      problemSlug,
      code,
      language,
      verdict: verdict || "Accepted",
      runtime: runtime || "48 ms",
      memory: memory || "42.1 MB",
      testResults: testResults || [],
    });

    if (verdict === "Accepted") {
      const alreadySolved = await SolvedProblem.findOne({
        userId: req.user._id,
        problemSlug,
      });

      if (!alreadySolved) {
        await SolvedProblem.create({ userId: req.user._id, problemSlug });
        await User.findByIdAndUpdate(req.user._id, { $inc: { solvedCount: 1 } });
      }
    }

    res.status(201).json({ submission });
  } catch (error) {
    console.error("CreateSubmission error:", error.message);
    res.status(500).json({ message: "Failed to record submission", error: error.message });
  }
};

// GET /api/submissions/:problemSlug
export const getSubmissions = async (req, res) => {
  try {
    const { problemSlug } = req.params;
    const submissions = await Submission.find({
      userId: req.user._id,
      problemSlug,
    }).sort({ createdAt: -1 });

    res.status(200).json({ submissions });
  } catch (error) {
    console.error("GetSubmissions error:", error.message);
    res.status(500).json({ message: "Failed to fetch submissions", error: error.message });
  }
};
