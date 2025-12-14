const Post = require("../models/Post");
const User = require("../models/User");

exports.getFeed = async (req, res) => {
  try {
    const userId = req.userId; // logged-in user

    // Get logged-in user's info to fetch who they follow
    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    // Fetch posts from user + users they follow
    const posts = await Post.find({
      user: { $in: [userId, ...user.following] }
    })
      .sort({ createdAt: -1 }) // latest posts first
      .populate("user", "username") // populate username
      .populate("comments.user", "username"); // populate commenter's username

    res.json({ feed: posts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
