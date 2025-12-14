const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {followUser,unfollowUser} = require("../controllers/followController");

router.post("/follow/:id", auth, followUser);
router.post("/unfollow/:id", auth, unfollowUser);

module.exports = router;
