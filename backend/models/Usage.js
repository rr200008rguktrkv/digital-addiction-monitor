const mongoose = require("mongoose");

const usageSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  age: Number,
  gender: Number,

  daily_screen_time_hours: Number,
  social_media_hours: Number,
  gaming_hours: Number,
  work_study_hours: Number,
  sleep_hours: Number,

  notifications_per_day: Number,
  app_opens_per_day: Number,
  weekend_screen_time: Number,

  academic_work_impact: Number,

  // AI Results
  addiction_level: String,
  probability: Number

}, { timestamps: true });

module.exports = mongoose.model("Usage", usageSchema);