/**
 * MenuItem Model (MongoDB Schema)
 * Defines structure for menu item documents
 */

const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
  {
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: [true, 'Restaurant ID is required']
    },
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true
    },
    description: {
      type: String,
      maxlength: 500
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Appetizers', 'Main Course', 'Curries', 'Rice & Biryani', 'Breads',
             'Desserts', 'Beverages', 'Snacks', 'Thali', 'Combo Meals', 'Fast Food']
    },
    spiceLevel: {
      type: String,
      enum: ['Mild', 'Medium', 'Spicy', 'Extra Spicy'],
      default: 'Medium'
    },
    isVeg: {
      type: Boolean,
      default: false
    },
    availability: {
      type: Boolean,
      default: true
    },
    image: String,
    preparationTime: {
      type: Number,
      default: 20 // minutes
    },
    calories: Number,
    allergens: [String],
    tags: [String]
  },
  { timestamps: true }
);

menuItemSchema.index({ restaurantId: 1 });
menuItemSchema.index({ category: 1 });
menuItemSchema.index({ availability: 1 });

module.exports = mongoose.model('MenuItem', menuItemSchema);
