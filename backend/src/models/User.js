/**
 * User Model (MongoDB Schema)
 * Defines structure for user documents in the database
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    // Basic Info
    firstName: {
      type: String,
      required: [true, 'Please provide first name'],
      trim: true,
      minlength: 2,
      maxlength: 50
    },
    lastName: {
      type: String,
      required: [true, 'Please provide last name'],
      trim: true,
      minlength: 2,
      maxlength: 50
    },
    email: {
      type: String,
      required: [true, 'Please provide email'],
      unique: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide valid email']
    },
    phoneNumber: {
      type: String,
      required: [true, 'Please provide phone number'],
      unique: true,
      match: [/^[0-9]{10}$/, 'Phone number must be 10 digits']
    },
    password: {
      type: String,
      required: [true, 'Please provide password'],
      minlength: 8,
      select: false // Don't return password by default in queries
    },

    // User Type
    userType: {
      type: String,
      enum: ['passenger', 'restaurant_admin', 'delivery_staff', 'platform_admin'],
      default: 'passenger'
    },

    // Profile
    profilePhoto: {
      type: String,
      default: null
    },

    // Account Status
    isActive: {
      type: Boolean,
      default: true
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    isBlocked: {
      type: Boolean,
      default: false,
      select: false
    },

    // Verification & Password Reset
    verificationToken: {
      type: String,
      select: false
    },
    verificationTokenExpiry: {
      type: Date,
      select: false
    },
    resetPasswordToken: {
      type: String,
      select: false
    },
    resetPasswordExpiry: {
      type: Date,
      select: false
    },

    // Metadata
    lastLoginAt: Date,
    loginAttempts: {
      type: Number,
      default: 0,
      select: false
    },
    lockUntil: {
      type: Date,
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
    }
  },
  { timestamps: true }
);

// ============================================================
// Indexes for Performance
// ============================================================
userSchema.index({ email: 1 });
userSchema.index({ phoneNumber: 1 });
userSchema.index({ userType: 1 });
userSchema.index({ createdAt: -1 });

// ============================================================
// Middleware: Hash Password Before Saving
// ============================================================
userSchema.pre('save', async function(next) {
  // Only hash if password is new or modified
  if (!this.isModified('password')) {
    next();
    return;
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// ============================================================
// Instance Methods
// ============================================================

/**
 * Compare plain password with hashed password
 * @param {String} plainPassword - Password from login request
 * @returns {Promise<Boolean>}
 */
userSchema.methods.comparePassword = async function(plainPassword) {
  return await bcrypt.compare(plainPassword, this.password);
};

/**
 * Get user data without sensitive fields
 * @returns {Object}
 */
userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  delete obj.resetPasswordToken;
  delete obj.verificationToken;
  delete obj.loginAttempts;
  delete obj.lockUntil;
  return obj;
};

/**
 * Check if account is locked due to failed login attempts
 * @returns {Boolean}
 */
userSchema.methods.isAccountLocked = function() {
  return this.lockUntil && this.lockUntil > Date.now();
};

// ============================================================
// Static Methods
// ============================================================

/**
 * Find user by email
 * @param {String} email
 * @returns {Promise<User>}
 */
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email: email.toLowerCase() });
};

/**
 * Generate a verification token
 * @returns {String} - Verification token
 */
userSchema.methods.generateVerificationToken = function() {
  const token = require('crypto').randomBytes(32).toString('hex');
  this.verificationToken = token;
  this.verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
  return token;
};

/**
 * Generate a password reset token
 * @returns {String} - Reset token
 */
userSchema.methods.generateResetToken = function() {
  const token = require('crypto').randomBytes(32).toString('hex');
  this.resetPasswordToken = token;
  this.resetPasswordExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
  return token;
};

module.exports = mongoose.model('User', userSchema);
