const express = require("express");
const User = require("../models/User");
const router = express.Router();

router.post("/update", async (req, res) => {
  const { userId, profile } = req.body;
  await User.findByIdAndUpdate(userId, { profile });
  res.json({ success: true });
});

module.exports = router;
