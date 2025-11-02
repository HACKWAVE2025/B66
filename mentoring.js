const express = require("express");
const MentorRequest = require('../models/mentoring/MentorRequest.js');
const router = express.Router();

router.post("/request", async (req, res) => {
  await MentorRequest.create(req.body);
  res.json({ success: true });
});

module.exports = router;
