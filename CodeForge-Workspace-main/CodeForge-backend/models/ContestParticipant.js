import mongoose from "mongoose";

const contestParticipantSchema = new mongoose.Schema(
  {
    contestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Contest",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    username: String,
    score: {
      type: Number,
      default: 0,
    },
    penaltyTime: {
      type: Number,
      default: 0,
    },
    solvedCount: {
      type: Number,
      default: 0,
    },
    rank: {
      type: Number,
    },
    submissions: [
      {
        problemSlug: String,
        passed: Boolean,
        timeMinutes: Number,
        attempts: Number,
      },
    ],
  },
  { timestamps: true }
);

contestParticipantSchema.index({ contestId: 1, userId: 1 }, { unique: true });

const ContestParticipant = mongoose.model("ContestParticipant", contestParticipantSchema);
export default ContestParticipant;
