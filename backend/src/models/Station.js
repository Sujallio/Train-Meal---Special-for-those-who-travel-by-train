/**
 * Station Model (MongoDB Schema)
 * Defines structure for railway station documents
 */

const mongoose = require('mongoose');

const stationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Station name is required'],
      trim: true
    },
    code: {
      type: String,
      required: [true, 'Station code is required'],
      unique: true,
      uppercase: true,
      trim: true
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true
    },
    state: {
      type: String,
      trim: true
    },
    platformCount: {
      type: Number,
      default: 1
    },
    coordinates: {
      lat: Number,
      lng: Number
    },
    restaurants: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    },
    address: String,
    contactNumber: String
  },
  { timestamps: true }
);

stationSchema.index({ code: 1 });
stationSchema.index({ city: 1 });
stationSchema.index({ isActive: 1 });

module.exports = mongoose.model('Station', stationSchema);
