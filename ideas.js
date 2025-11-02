const express = require("express");
const Idea = require('../models/ideas/Idea.js');
const router = express.Router();

router.post("/submit", async (req, res) => {
  const idea = await Idea.create(req.body);
  res.json({ success: true });
});

module.exports = router;
