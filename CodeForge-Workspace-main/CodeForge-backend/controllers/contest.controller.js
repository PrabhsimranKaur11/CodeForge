import Contest from "../models/Contest.js";
import ContestParticipant from "../models/ContestParticipant.js";

// GET /api/contests
export const getContests = async (req, res) => {
  try {
    const contests = await Contest.find().sort({ startTime: -1 });
    res.status(200).json({ contests });
  } catch (error) {
    console.error("GetContests error:", error.message);
    res.status(500).json({ message: "Failed to fetch contests", error: error.message });
  }
};

// GET /api/contests/:slug
export const getContestBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const contest = await Contest.findOne({ slug });
    if (!contest) {
      return res.status(404).json({ message: `Contest '${slug}' not found` });
    }
    res.status(200).json({ contest });
  } catch (error) {
    console.error("GetContestBySlug error:", error.message);
    res.status(500).json({ message: "Failed to fetch contest", error: error.message });
  }
};

// GET /api/contests/:slug/leaderboard
// ── SYLLABUS TOPIC: MongoDB Aggregation Pipeline ($match, $lookup, $unwind, $sort, $project) ──
export const getContestLeaderboard = async (req, res) => {
  try {
    const { slug } = req.params;
    const contest = await Contest.findOne({ slug });
    if (!contest) {
      return res.status(404).json({ message: `Contest '${slug}' not found` });
    }

    // Native MongoDB Aggregation Pipeline
    const leaderboard = await ContestParticipant.aggregate([
      // Stage 1: Filter participants of this specific contest
      { $match: { contestId: contest._id } },

      // Stage 2: Join with Users collection to get user details
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "userDetails",
        },
      },

      // Stage 3: Flatten the joined array
      {
        $unwind: {
          path: "$userDetails",
          preserveNullAndEmptyArrays: true,
        },
      },

      // Stage 4: Sort by score descending, penalty time ascending
      { $sort: { score: -1, penaltyTime: 1 } },

      // Stage 5: Project the final leaderboard presentation shape
      {
        $project: {
          _id: 1,
          rank: 1,
          score: 1,
          penaltyTime: 1,
          solvedCount: 1,
          username: { $ifNull: ["$userDetails.fullName", "$username"] },
          email: "$userDetails.email",
          avatar: "$userDetails.avatar",
          country: { $literal: "US" },
          isCurrentUser: {
            $cond: {
              if: req.user ? { $eq: ["$userId", req.user._id] } : false,
              then: true,
              else: false,
            },
          },
        },
      },
    ]);

    // If no live participants recorded yet, return sample ranked list
    if (!leaderboard || leaderboard.length === 0) {
      const mockLeaderboard = [
        { rank: 1, username: 'tourist_forge', score: 2400, penaltyTime: 42, solvedCount: 4, country: 'PL' },
        { rank: 2, username: 'algo_zenith', score: 2350, penaltyTime: 51, solvedCount: 4, country: 'US' },
        { rank: 3, username: 'byte_sorcerer', score: 2280, penaltyTime: 58, solvedCount: 4, country: 'IN' },
        { rank: 4, username: 'binary_ninja', score: 1800, penaltyTime: 36, solvedCount: 3, country: 'JP' },
        { rank: 5, username: 'quantum_coder', score: 1750, penaltyTime: 44, solvedCount: 3, country: 'DE' },
        { rank: 6, username: 'dev_artisan', score: 1720, penaltyTime: 49, solvedCount: 3, country: 'CA' },
        { rank: 7, username: 'null_pointer', score: 1200, penaltyTime: 22, solvedCount: 2, country: 'GB' },
        { rank: 8, username: req.user?.fullName || 'you (Your Rank)', score: 700, penaltyTime: 35, solvedCount: 2, country: 'IN', isCurrentUser: true },
      ];
      return res.status(200).json({ leaderboard: mockLeaderboard });
    }

    // Attach ranks
    const ranked = leaderboard.map((item, idx) => ({
      ...item,
      rank: idx + 1,
      solved: item.solvedCount || 0,
    }));

    res.status(200).json({ leaderboard: ranked });
  } catch (error) {
    console.error("GetContestLeaderboard error:", error.message);
    res.status(500).json({ message: "Failed to aggregate leaderboard", error: error.message });
  }
};
