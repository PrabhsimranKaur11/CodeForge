import Discussion from "../models/Discussion.js";
import Comment from "../models/Comment.js";

// GET /api/discussions
export const getDiscussions = async (req, res) => {
  try {
    const { category, search, sortBy } = req.query;
    let query = {};

    if (category && category !== "All") {
      query.category = new RegExp(`^${category}$`, "i");
    }
    if (search) {
      const q = search.trim();
      query.$or = [
        { title: { $regex: q, $options: "i" } },
        { content: { $regex: q, $options: "i" } },
        { tags: { $regex: q, $options: "i" } },
      ];
    }

    let discussionsQuery = Discussion.find(query);

    if (sortBy === "upvotes") {
      discussionsQuery = discussionsQuery.sort({ upvotes: -1 });
    } else {
      discussionsQuery = discussionsQuery.sort({ createdAt: -1 });
    }

    const discussions = await discussionsQuery.populate("author", "fullName email avatar");
    res.status(200).json({ discussions });
  } catch (error) {
    console.error("GetDiscussions error:", error.message);
    res.status(500).json({ message: "Failed to fetch discussions", error: error.message });
  }
};

// GET /api/discussions/:id
export const getDiscussionById = async (req, res) => {
  try {
    const { id } = req.params;
    let discussion;

    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      discussion = await Discussion.findById(id).populate("author", "fullName email avatar");
    } else {
      // In case ID is a slug
      discussion = await Discussion.findOne({ $or: [{ slug: id }, { _id: id }] }).populate("author", "fullName email avatar");
    }

    if (!discussion) {
      return res.status(404).json({ message: "Discussion post not found" });
    }

    // Increment view count
    discussion.views = (discussion.views || 0) + 1;
    await discussion.save();

    res.status(200).json({ discussion });
  } catch (error) {
    console.error("GetDiscussionById error:", error.message);
    res.status(500).json({ message: "Error fetching discussion", error: error.message });
  }
};

// POST /api/discussions
export const createDiscussion = async (req, res) => {
  try {
    const { title, content, category, tags } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const newDiscussion = await Discussion.create({
      title,
      content,
      category: category || "Algorithms",
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(",").map(t => t.trim()) : []),
      author: req.user._id,
      authorName: req.user.fullName || "Engineer",
      authorAvatar: req.user.avatar || "",
      views: 1,
      upvotes: 1,
      commentCount: 0,
    });

    res.status(201).json({ discussion: newDiscussion });
  } catch (error) {
    console.error("CreateDiscussion error:", error.message);
    res.status(500).json({ message: "Failed to create discussion", error: error.message });
  }
};

// POST /api/discussions/:id/upvote
export const upvoteDiscussion = async (req, res) => {
  try {
    const { id } = req.params;
    const discussion = await Discussion.findById(id);

    if (!discussion) {
      return res.status(404).json({ message: "Discussion not found" });
    }

    const userId = req.user._id;
    const hasUpvoted = discussion.upvotedBy.some(u => u.toString() === userId.toString());

    if (hasUpvoted) {
      discussion.upvotes = Math.max(0, discussion.upvotes - 1);
      discussion.upvotedBy = discussion.upvotedBy.filter(u => u.toString() !== userId.toString());
    } else {
      discussion.upvotes += 1;
      discussion.upvotedBy.push(userId);
    }

    await discussion.save();
    res.status(200).json({ upvotes: discussion.upvotes, hasUpvoted: !hasUpvoted });
  } catch (error) {
    console.error("UpvoteDiscussion error:", error.message);
    res.status(500).json({ message: "Failed to toggle upvote", error: error.message });
  }
};
