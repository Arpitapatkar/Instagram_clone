const Post = require("../models/Post");


//like handling
exports.likePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.userId;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.likes.includes(userId)) {
      return res.status(400).json({ message: "You already liked this post" });
    }

    post.likes.push(userId);
    await post.save();

    res.json({ message: "Post liked successfully", likesCount: post.likes.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


//unlike handling
exports.unlikePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.userId;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (!post.likes.includes(userId)) {
      return res.status(400).json({ message: "You have not liked this post" });
    }

    post.likes = post.likes.filter(id => id.toString() !== userId);
    await post.save();

    res.json({ message: "Post unliked successfully", likesCount: post.likes.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
