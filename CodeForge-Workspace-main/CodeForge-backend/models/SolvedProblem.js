import mongoose from "mongoose";

const solvedProblemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    problemSlug: {
      type: String,
      required: true,
    },
    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem",
    },
    solvedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

solvedProblemSchema.index({ userId: 1, problemSlug: 1 }, { unique: true });

const SolvedProblem = mongoose.model("SolvedProblem", solvedProblemSchema);
export default SolvedProblem;
