/**
 * Restaurant Model (MongoDB Schema)
 * Defines structure for restaurant documents
 */

const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema(
  {
    // Admin Reference
    adminUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Admin user reference required']
    },

    // Basic Info
    name: {
      type: String,
      required: [true, 'Please provide restaurant name'],
      trim: true,
      minlength: 3,
      maxlength: 100
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    phoneNumber: {
      type: String,
      required: true
    },
    description: {
      type: String,
      maxlength: 500
    },

    // Cuisine & Categories
    cuisineType: [{
      type: String,
      enum: [
        'Vegetarian',
        'Non-Vegetarian',
        'Mixed',
        'Indian',
        'Chinese',
        'Continental',
        'Fast Food',
        'Desserts',
        'Beverages'
      ]
    }],

    // Location & Availability
    stationIds: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Station'
    }],
    address: {
      type: String,
      required: true
    },
    latitude: Number,
    longitude: Number,
    
    operatingHours: {
      openingTime: {
        type: String,
        match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format HH:MM']
      },
      closingTime: {
        type: String,
        match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format HH:MM']
      }
    },

    // Recognition & Verification
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    reviewCount: {
      type: Number,
      default: 0
    },
    hygieneBadge: {
      type: Boolean,
      default: false
    },
    verificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending'
    },
    rejectionReason: String,

    // Media
    logo: String,
    bannerImage: String,

    // Financial Info
    bankDetails: {
      accountNumber: {
        type: String,
        select: false // Don't return by default
      },
      bankName: String,
      ifscCode: String,
      accountHolderName: String
    },
    
    totalEarnings: {
      type: Number,
      default: 0
    },
    totalOrders: {
      type: Number,
      default: 0
    },
    completionRate: {
      type: Number,
      default: 0
    },

    // Status
    isActive: {
      type: Boolean,
      default: true
    },
    isBlocked: {
      type: Boolean,
      default: false,
      select: false
    },
    blockReason: {
      type: String,
      select: false
    },

    // Timestamps
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    },
    verifiedAt: Date
  },
  { timestamps: true }
);

// ============================================================
// Indexes for Performance
// ============================================================
restaurantSchema.index({ adminUserId: 1 });
restaurantSchema.index({ stationIds: 1 });
restaurantSchema.index({ verificationStatus: 1 });
restaurantSchema.index({ rating: -1 });
restaurantSchema.index({ createdAt: -1 });

// ============================================================
// Middleware
// ============================================================

restaurantSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// ============================================================
// Instance Methods
// ============================================================

/**
 * Get restaurant info for public display
 * @returns {Object}
 */
restaurantSchema.methods.getPublicInfo = function() {
  return {
    id: this._id,
    name: this.name,
    cuisineType: this.cuisineType,
    rating: this.rating,
    reviewCount: this.reviewCount,
    hygieneBadge: this.hygieneBadge,
    logo: this.logo,
    operatingHours: this.operatingHours
  };
};

/**
 * Check if restaurant is open at current time
 * @returns {Boolean}
 */
restaurantSchema.methods.isOpen = function() {
  if (!this.operatingHours) return true;
  
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  
  return currentTime >= this.operatingHours.openingTime &&
         currentTime <= this.operatingHours.closingTime;
};

// ============================================================
// Static Methods
// ============================================================

/**
 * Find verified restaurants at a station
 * @param {ObjectId} stationId
 * @returns {Promise<Array>}
 */
restaurantSchema.statics.findAtStation = function(stationId) {
  return this.find({
    stationIds: stationId,
    verificationStatus: 'verified',
    isActive: true,
    isBlocked: false
  }).sort({ rating: -1 });
};

module.exports = mongoose.model('Restaurant', restaurantSchema);
