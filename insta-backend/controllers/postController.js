const Post = require("../models/Post");

exports.createPost = async (req, res) => {
  try {
    const { image, caption } = req.body;

    if (!image) {
      return res.status(400).json({ message: "Image URL is required" });
    }

    const post = await Post.create({
      user: req.userId, // logged-in user
      image,
      caption
    });
    
    res.status(201).json({ message: "Post created successfully", post });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
