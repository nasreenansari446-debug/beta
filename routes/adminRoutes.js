
const express = require("express");
const router = express.Router();
const Freelancer = require("../models/Freelancer");
const Report = require("../models/Report");

router.get("/dashboard", async (req, res) => {
  const freelancers = await Freelancer.find();
  const reports = await Report.find().populate("freelancerId");
  res.json({ freelancers, reports });
});

module.exports = router;
