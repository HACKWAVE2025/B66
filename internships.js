const express = require("express");
const Internship = require("../models/Internship");
const router = express.Router();

// ✅ Add Internship
router.post("/add", async (req, res) => {
  const data = await Internship.create(req.body);
  res.json({ success: true, data });
});

// ✅ Get all internships
router.get("/all", async (req, res) => {
  const list = await Internship.find();
  res.json(list);
});

module.exports = router;
