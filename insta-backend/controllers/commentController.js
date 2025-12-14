const Post = require("../models/Post");

exports.addComment = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.userId;
    const { text } = req.body;

    if (!text) return res.status(400).json({ message: "Comment text is required!" });

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({ user: userId, text });
    await post.save();

    res.json({ message: "Comment added successfully", comments: post.comments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
