import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },
    avatar: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["online", "away", "offline"],
      default: "offline",
    },
    lastSeen: {
      type: Date,
      default: Date.now,
    },
    bio: {
      type: String,
      default: "",
      maxlength: 160,
    },
    phone: {
      type: String,
      default: "",
    },

    // ── CodeForge Fields ──
    contestRating: {
      type: Number,
      default: 1500,
    },
    globalRank: {
      type: String,
      default: "Unranked",
    },
    streak: {
      type: Number,
      default: 0,
    },
    lastLoginDate: {
      type: String,   // stores YYYY-MM-DD so timezone-agnostic comparison is easy
      default: null,
    },
    solvedCount: {
      type: Number,
      default: 0,
    },
    badges: [
      {
        name: String,
        tier: String,
        icon: String,
      },
    ],

    // ── Password Reset Fields ──
    resetPasswordToken: {
      type: String,
      default: null,
    },
    resetPasswordCode: {
      type: String,
      default: null,
    },
    resetPasswordExpires: {
      type: Date,
      default: null,
    },
    subscription: {
      plan: {
        type: String,
        enum: ["free", "pro", "team"],
        default: "free",
      },
      billingCycle: {
        type: String,
        enum: ["monthly", "annual", null],
        default: null,
      },
      txnId: {
        type: String,
        default: null,
      },
      amountPaid: {
        type: Number,
        default: 0,
      },
      activatedAt: {
        type: Date,
        default: null,
      },
    },
  },
  { timestamps: true }
);

// Remove password from JSON output by default
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  return user;
};

// ── SYLLABUS TOPIC: Mongoose Virtuals ──
userSchema.virtual("userHandle").get(function () {
  return `@${(this.email || "user").split("@")[0].toLowerCase()}`;
});

// ── SYLLABUS TOPIC: Mongoose Static Methods ──
userSchema.statics.findActiveStreakers = function (minStreak = 3) {
  return this.find({ streak: { $gte: minStreak } })
    .select("fullName email streak contestRating avatar")
    .sort({ streak: -1 });
};

// Enable virtuals in toObject / toJSON transforms
userSchema.set("toObject", { virtuals: true });
userSchema.set("toJSON", { virtuals: true });

const User = mongoose.model("User", userSchema);
export default User;