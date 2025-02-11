const mongoose = require('mongoose');

// Define schema for tracks

const trackSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  artist: {
    type: String,
    required: true
  },
});

// Create a model object that interacts with the database
const TrackModel = mongoose.model('Track', trackSchema);

module.exports = TrackModel;