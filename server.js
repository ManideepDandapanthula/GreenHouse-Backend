require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cron = require("node-cron");
const axios = require("axios");

const Greenhouse = require("./model"); // adjust path if needed
const greenhouseRoutes = require("./sensorRouter");

const app = express();
app.use(cors());
app.use(express.json());

/* ================= DATABASE ================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Atlas Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

/* ================= ROUTES ================= */
app.use("/api/greenhouse", greenhouseRoutes);

/* ================= AUTO SENSOR FETCH ================= */

const CHANNEL_ID = process.env.THINGSPEAK_CHANNEL_ID;
const API_KEY = process.env.THINGSPEAK_READ_API_KEY;

// Every 20 seconds
cron.schedule("*/20 * * * * *", async () => {
  try {
    const res = await axios.get(
      `https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds.json?api_key=${API_KEY}&results=1`,
    );

    const feed = res.data.feeds[0];

    if (!feed) return;

    await Greenhouse.create({
      temperature: Number(feed.field1),
      humidity: Number(feed.field3),
      soilMoisture: Number(feed.field4),
      light: Number(feed.field5),
      co2: Number(feed.field6),
      timestamp: feed.created_at,
    });

    console.log("🌱 Sensor data auto-saved:", feed.created_at);
  } catch (err) {
    console.error("Auto Fetch Error:", err.message);
  }
});

/* ================= SERVER ================= */
const PORT = 3637;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
