const express = require("express");
const router = express.Router();

const Greenhouse = require("./model"); // adjust path if model is elsewhere

// Save sensor data
router.post("/", async (req, res) => {
  try {
    const data = await Greenhouse.create(req.body);
    console.log("Saved data:", data);
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get data by date range
router.get("/range", async (req, res) => {
  const { startDate, endDate } = req.query;

  try {
    const data = await Greenhouse.find({
      timestamp: {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      },
    }).sort({ timestamp: 1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
