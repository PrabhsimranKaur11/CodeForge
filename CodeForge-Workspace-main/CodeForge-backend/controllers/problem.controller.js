import Problem from "../models/Problem.js";
import SolvedProblem from "../models/SolvedProblem.js";
import Bookmark from "../models/Bookmark.js";

// GET /api/problems
export const getProblems = async (req, res) => {
  try {
    const { difficulty, topic, search, status, sortBy, premium } = req.query;
    let query = {};

    if (difficulty && difficulty !== "All") {
      query.difficulty = new RegExp(`^${difficulty}$`, "i");
    }
    if (topic && topic !== "All") {
      query.topics = topic;
    }
    if (search) {
      const q = search.trim();
      const num = parseInt(q, 10);
      const orClauses = [
        { title: { $regex: q, $options: "i" } },
        { slug: { $regex: q, $options: "i" } },
      ];
      if (!isNaN(num)) orClauses.push({ number: num });
      query.$or = orClauses;
    }

    let problemsQuery = Problem.find(query);

    if (sortBy === "difficulty") {
      problemsQuery = problemsQuery.sort({ difficulty: 1 });
    } else {
      problemsQuery = problemsQuery.sort({ number: 1 });
    }

    const problems = await problemsQuery.select("number title slug difficulty acceptanceRate topics isPremium");

    // Fetch user-specific solve/bookmark status if authenticated
    let solvedSlugs = new Set();
    let bookmarkedSlugs = new Set();

    if (req.user) {
      const [solvedDocs, bookmarkDocs] = await Promise.all([
        SolvedProblem.find({ userId: req.user._id }).select("problemSlug"),
        Bookmark.find({ userId: req.user._id }).select("problemSlug"),
      ]);
      solvedSlugs = new Set(solvedDocs.map((s) => s.problemSlug));
      bookmarkedSlugs = new Set(bookmarkDocs.map((b) => b.problemSlug));
    }

    let enriched = problems.map((p) => ({
      ...p.toObject(),
      isSolved: solvedSlugs.has(p.slug),
      isBookmarked: bookmarkedSlugs.has(p.slug),
    }));

    if (status === "Solved") {
      enriched = enriched.filter((p) => p.isSolved);
    } else if (status === "Unsolved") {
      enriched = enriched.filter((p) => !p.isSolved);
    }

    res.status(200).json({ problems: enriched, total: enriched.length });
  } catch (error) {
    console.error("GetProblems error:", error.message);
    res.status(500).json({ message: "Failed to fetch problems", error: error.message });
  }
};

// GET /api/problems/:slug
export const getProblemBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const problem = await Problem.findOne({ slug });
    if (!problem) {
      return res.status(404).json({ message: `Problem '${slug}' not found` });
    }

    let isSolved = false;
    let isBookmarked = false;

    if (req.user) {
      const [solved, bookmark] = await Promise.all([
        SolvedProblem.findOne({ userId: req.user._id, problemSlug: slug }),
        Bookmark.findOne({ userId: req.user._id, problemSlug: slug }),
      ]);
      isSolved = !!solved;
      isBookmarked = !!bookmark;
    }

    res.status(200).json({
      problem: {
        ...problem.toObject(),
        isSolved,
        isBookmarked,
      },
    });
  } catch (error) {
    console.error("GetProblemBySlug error:", error.message);
    res.status(500).json({ message: "Error fetching problem", error: error.message });
  }
};

// POST /api/problems/:slug/bookmark
export const toggleBookmark = async (req, res) => {
  try {
    const { slug } = req.params;
    const existing = await Bookmark.findOne({ userId: req.user._id, problemSlug: slug });

    if (existing) {
      await Bookmark.findByIdAndDelete(existing._id);
      return res.status(200).json({ bookmarked: false });
    } else {
      await Bookmark.create({ userId: req.user._id, problemSlug: slug });
      return res.status(200).json({ bookmarked: true });
    }
  } catch (error) {
    console.error("ToggleBookmark error:", error.message);
    res.status(500).json({ message: "Bookmark toggle failed", error: error.message });
  }
};

// POST /api/problems/:slug/toggle-solved
export const toggleSolved = async (req, res) => {
  try {
    const { slug } = req.params;
    const existing = await SolvedProblem.findOne({ userId: req.user._id, problemSlug: slug });

    if (existing) {
      await SolvedProblem.findByIdAndDelete(existing._id);
      return res.status(200).json({ solved: false });
    } else {
      await SolvedProblem.create({ userId: req.user._id, problemSlug: slug });
      return res.status(200).json({ solved: true });
    }
  } catch (error) {
    console.error("ToggleSolved error:", error.message);
    res.status(500).json({ message: "Solved toggle failed", error: error.message });
  }
};
