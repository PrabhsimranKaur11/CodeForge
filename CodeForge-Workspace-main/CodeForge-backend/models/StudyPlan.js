import mongoose from "mongoose";

const studyPlanSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    tagline: String,
    description: String,
    category: {
      type: String,
      enum: ["Foundations", "Algorithms", "Advanced", "Interview Ready"],
      default: "Foundations",
    },
    badge: String,
    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    color: String,
    modules: [
      {
        title: String,
        description: String,
        visualizerTopic: String,
        problemSlugs: [String],
      },
    ],
  },
  { timestamps: true }
);

const StudyPlan = mongoose.model("StudyPlan", studyPlanSchema);
export default StudyPlan;
