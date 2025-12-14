const User = require("../models/User");


//follower handling
exports.followUser = async (req, res) => {
  try {
    const userId = req.userId; // logged-in user
    const targetUserId = req.params.id; // jisko follow karna hai

    if (userId === targetUserId) {
      return res.status(400).json({ message: "You cannot follow yourself" });
    }

    const user = await User.findById(userId);
    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.following.includes(targetUserId)) {
      return res.status(400).json({ message: "Already following" });
    }

    user.following.push(targetUserId);
    targetUser.followers.push(userId);

    await user.save();
    await targetUser.save();

    res.json({ message: "User followed successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


//following handling
exports.unfollowUser = async (req, res) => {
  try {
    const userId = req.userId;
    const targetUserId = req.params.id;

    const user = await User.findById(userId);
    const targetUser = await User.findById(targetUserId);

    if (!targetUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.following.includes(targetUserId)) {
      return res.status(400).json({ message: "You are not following this user" });
    }

    user.following = user.following.filter(
      id => id.toString() !== targetUserId
    );

    targetUser.followers = targetUser.followers.filter(
      id => id.toString() !== userId
    );

    await user.save();
    await targetUser.save();

    res.json({ message: "User unfollowed successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
