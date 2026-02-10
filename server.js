const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const greenhouseRoutes = require("./sensorRouter.js"); // no .js needed
const mongoURI = process.env.MONGODB_URI;
const app = express();
const port = 3637;

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

// MongoDB Connection
mongoose
  .connect(mongoURI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/greenhouse", greenhouseRoutes);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
