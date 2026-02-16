
const express = require("express");
const router = express.Router();
const Freelancer = require("../models/Freelancer");
const Report = require("../models/Report");

// Register Freelancer
router.post("/register", async (req, res) => {
  try {
    const freelancer = new Freelancer(req.body);
    await freelancer.save();
    res.json({ success: true, message: "Registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Edit Freelancer using mobile + passkey
router.post("/edit", async (req, res) => {
  const { mobile, passkey, updateData } = req.body;
  const freelancer = await Freelancer.findOne({ mobile, passkey });
  if (!freelancer) return res.status(400).json({ message: "Invalid credentials" });

  await Freelancer.updateOne({ _id: freelancer._id }, updateData);
  res.json({ success: true, message: "Profile updated" });
});

// Delete Freelancer
router.post("/delete", async (req, res) => {
  const { mobile, passkey } = req.body;
  const freelancer = await Freelancer.findOne({ mobile, passkey });
  if (!freelancer) return res.status(400).json({ message: "Invalid credentials" });

  await Freelancer.deleteOne({ _id: freelancer._id });
  res.json({ success: true, message: "Profile deleted" });
});

// Report Freelancer
router.post("/report", async (req, res) => {
  const { freelancerId, reason } = req.body;
  const report = new Report({ freelancerId, reason });
  await report.save();
  res.json({ success: true, message: "Report submitted" });
});

module.exports = router;
