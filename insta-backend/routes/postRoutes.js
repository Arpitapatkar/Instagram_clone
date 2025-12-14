const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { createPost } = require("../controllers/postController");
const { likePost, unlikePost } = require("../controllers/likeController");
const { addComment } = require("../controllers/commentController");


// Create a new post
router.post("/posts", auth, createPost);

//Like / Unlike a post
router.post("/posts/:id/like", auth, likePost);
router.post("/posts/:id/unlike", auth, unlikePost);

// Add a comment
router.post("/posts/:id/comment", auth, addComment);

module.exports = router;
