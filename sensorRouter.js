const express = require("express");
const router = express.Router();
const Greenhouse = require("./model"); // adjust path if needed

/* =========================================
   GET LATEST 20 RECORDS (for dashboard)
========================================= */
router.get("/latest", async (req, res) => {
  try {
    const data = await Greenhouse.find()
      .sort({ timestamp: -1 }) // newest first
      .limit(20);

    res.json(data.reverse()); // send oldest → newest for chart order
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================================
   GET DATA BY DATE RANGE
========================================= */
router.get("/range", async (req, res) => {
  const { startDate, endDate } = req.query;

  if (!startDate || !endDate) {
    return res.status(400).json({ error: "Start date and end date required" });
  }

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
