const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { getFeed } = require("../controllers/feedController");

// Get feed posts
router.get("/feed", auth, getFeed);

module.exports = router;
