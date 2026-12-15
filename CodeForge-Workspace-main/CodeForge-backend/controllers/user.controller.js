import fs from "fs";
import os from "os";
import path from "path";
import { fileURLToPath } from "url";
import User from "../models/User.js";
import { uploadToCloudinary } from "../utils/cloudinary.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPLOADS_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "codeforge-uploads")
  : path.join(__dirname, "..", "uploads");

// Ensure local uploads directory exists safely (Vercel /var/task is read-only)
try {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
} catch (err) {
  console.warn("Local uploads directory unavailable:", err.message);
}

// GET /api/users — Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    console.error("GetAllUsers error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// GET /api/users/:id — Get single user
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("GetUserById error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// PATCH /api/users/:id — Update user profile
export const updateUser = async (req, res) => {
  try {
   const { fullName, avatar, bio, phone } = req.body;

    // Only allow users to update their own profile
    if (req.params.id !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only update your own profile" });
    }

    const updateData = {};
    if (fullName) updateData.fullName = fullName;
    if (typeof bio === "string") updateData.bio = bio.slice(0, 160);
    if (typeof phone === "string") updateData.phone = phone;

    // Handle avatar upload (supports both multipart file and base64 Data URL)
    if (req.file) {
      if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.USE_LOCAL_UPLOADS !== "true") {
        try {
          const result = await uploadToCloudinary(req.file.buffer, "codeforge/avatars");
          updateData.avatar = result.secure_url;
        } catch (cErr) {
          console.warn("Cloudinary upload failed, falling back to local file storage:", cErr.message);
        }
      }

      if (!updateData.avatar) {
        const ext = path.extname(req.file.originalname) || ".png";
        const filename = `avatar-${req.params.id}-${Date.now()}${ext}`;
        const filePath = path.join(UPLOADS_DIR, filename);
        fs.writeFileSync(filePath, req.file.buffer);
        updateData.avatar = `/api/uploads/${filename}`;
      }
    } else if (avatar) {
      if (typeof avatar === "string" && avatar.startsWith("data:image/")) {
        try {
          const matches = avatar.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
          if (matches) {
            const ext = matches[1] === "jpeg" ? ".jpg" : `.${matches[1]}`;
            const buffer = Buffer.from(matches[2], "base64");
            const filename = `avatar-${req.params.id}-${Date.now()}${ext}`;
            const filePath = path.join(UPLOADS_DIR, filename);
            fs.writeFileSync(filePath, buffer);
            updateData.avatar = `/api/uploads/${filename}`;
          } else {
            updateData.avatar = avatar;
          }
        } catch (base64Err) {
          console.error("Base64 avatar save error:", base64Err.message);
          updateData.avatar = avatar;
        }
      } else {
        updateData.avatar = avatar;
      }
    }

    const updatedUser = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    }).select("-password");

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("UpdateUser error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// PATCH /api/users/:id/status — Update user online status
export const updateUserStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["online", "away", "offline"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const updateData = { status };

    // Update lastSeen when going offline
    if (status === "offline") {
      updateData.lastSeen = new Date();
    }

    const updatedUser = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    }).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("UpdateUserStatus error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
// GET /api/users/search?q=... — Search users by name or email
export const searchUsers = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || !q.trim()) {
      return res.status(200).json([]);
    }

    const escaped = q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'i');

    const users = await User.find({
      _id: { $ne: req.user._id },
      $or: [{ fullName: regex }, { email: regex }],
    })
      .select('fullName email avatar status')
      .limit(20);

    res.status(200).json(users);
  } catch (error) {
    console.error("SearchUsers error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};