const mongoose = require("mongoose");

const greenhouseSchema = new mongoose.Schema({
  temperature: Number,
  humidity: Number,
  soilMoisture: Number,
  light: Number,
  co2: Number,
  timestamp: Date,
});

module.exports = mongoose.model("Greenhouse", greenhouseSchema);
