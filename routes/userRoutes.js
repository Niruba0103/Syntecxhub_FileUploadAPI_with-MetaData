const express = require("express");
const fs = require("fs");
const User = require("../models/User");
const upload = require("../middleware/upload");

const router = express.Router();

// Create a new user with profile image
router.post("/users", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

// Upload or update profile image
router.put(
  "/users/:id/profile-picture",
  upload.single("image"),
  async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // delete old image
    if (user.profileImage?.path) {
      fs.unlinkSync(user.profileImage.path);
    }

    user.profileImage = {
      filename: req.file.filename,
      path: req.file.path,
      mimetype: req.file.mimetype,
      size: req.file.size,
      url: `/uploads/${req.file.filename}`
    };

    await user.save();
    res.json({ message: "Profile picture uploaded", user });
  }
);

//Delete user and profile image
router.delete("/users/:id/profile-picture", async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user || !user.profileImage)
    return res.status(404).json({ message: "Image not found" });

  fs.unlinkSync(user.profileImage.path);
  user.profileImage = undefined;
  await user.save();

  res.json({ message: "Profile picture deleted" });
});

module.exports = router;
