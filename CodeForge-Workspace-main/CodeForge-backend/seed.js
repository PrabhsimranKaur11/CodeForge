import mongoose from "mongoose";
import dotenv from "dotenv";
import Problem from "./models/Problem.js";
import Contest from "./models/Contest.js";
import Discussion from "./models/Discussion.js";
import StudyPlan from "./models/StudyPlan.js";
import User from "./models/User.js";
import { SEED_PROBLEMS, SEED_CONTESTS, SEED_DISCUSSIONS, SEED_STUDY_PLANS } from "./seedData.js";

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/codeforge";

async function runSeed() {
  console.log("⚡ Starting CodeForge database seed...");
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`Connected to MongoDB at ${MONGO_URI}`);

    // Seed Problems
    console.log("Seeding 12 originally written problems...");
    for (const prob of SEED_PROBLEMS) {
      await Problem.findOneAndUpdate({ slug: prob.slug }, prob, { upsert: true, new: true });
    }
    console.log(`✓ Seeded ${SEED_PROBLEMS.length} problems successfully.`);

    // Seed Contests
    console.log("Seeding contests...");
    for (const contest of SEED_CONTESTS) {
      await Contest.findOneAndUpdate({ slug: contest.slug }, contest, { upsert: true, new: true });
    }
    console.log(`✓ Seeded ${SEED_CONTESTS.length} contests.`);

    // Seed Discussions
    console.log("Seeding community discussions...");
    // Ensure an author exists
    let seedAuthor = await User.findOne({ email: "admin@codeforge.dev" });
    if (!seedAuthor) {
      seedAuthor = await User.create({
        fullName: "CodeForge Master",
        email: "admin@codeforge.dev",
        password: "$2a$10$abcdefghijklmnopqrstuvwxyz123456789", // dummy hash
        contestRating: 2450,
        globalRank: "#12",
        streak: 42,
        solvedCount: 350,
      });
    }

    for (const disc of SEED_DISCUSSIONS) {
      await Discussion.findOneAndUpdate(
        { title: disc.title },
        { ...disc, author: seedAuthor._id },
        { upsert: true, new: true }
      );
    }
    console.log(`✓ Seeded ${SEED_DISCUSSIONS.length} discussions.`);

    // Seed Study Plans
    console.log("Seeding study plans...");
    for (const plan of SEED_STUDY_PLANS) {
      await StudyPlan.findOneAndUpdate({ slug: plan.slug }, plan, { upsert: true, new: true });
    }
    console.log(`✓ Seeded ${SEED_STUDY_PLANS.length} study plans.`);

    console.log("\n🎉 CodeForge database seeding finished successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

runSeed();
