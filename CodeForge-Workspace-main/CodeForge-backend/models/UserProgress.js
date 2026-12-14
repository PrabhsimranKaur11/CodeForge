import mongoose from "mongoose";

const userProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    solvedProblems: [
      {
        slug: String,
        solvedAt: { type: Date, default: Date.now },
      },
    ],
    bookmarkedProblems: [
      {
        slug: String,
        savedAt: { type: Date, default: Date.now },
      },
    ],
    completedVisualizers: [
      {
        topicId: String,
        completedAt: { type: Date, default: Date.now },
      },
    ],
    studyPlanProgress: [
      {
        planSlug: String,
        completedProblems: [String],
        completedVisualizers: [String],
      },
    ],
    streak: {
      type: Number,
      default: 0,
    },
    lastActivityDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const UserProgress = mongoose.model("UserProgress", userProgressSchema);
export default UserProgress;
