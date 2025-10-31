const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  destination: { type: String, required: true },
  startDate: { type: Date },
  endDate: { type: Date },
  details: { type: String },
});

module.exports = mongoose.model('Trip', TripSchema);
