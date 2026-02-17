/**
 * Order Model (MongoDB Schema)
 * Defines structure for order documents
 */

const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MenuItem'
  },
  name: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true }
});

const orderSchema = new mongoose.Schema(
  {
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: [true, 'Restaurant ID is required']
    },
    passengerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Passenger ID is required']
    },
    items: [orderItemSchema],
    totalAmount: {
      type: Number,
      required: [true, 'Total amount is required']
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'preparing', 'ready', 'in-delivery', 'delivered', 'cancelled'],
      default: 'pending'
    },
    stationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Station'
    },
    trainNumber: String,
    coachNumber: String,
    seatNumber: String,
    deliveryTime: String,
    paymentMethod: {
      type: String,
      enum: ['cod', 'online', 'upi'],
      default: 'cod'
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'refunded'],
      default: 'pending'
    },
    specialInstructions: String,
    rating: { type: Number, min: 1, max: 5 },
    review: String,
    acceptedAt: Date,
    preparingAt: Date,
    readyAt: Date,
    deliveredAt: Date,
    cancelledAt: Date,
    cancellationReason: String,
    completedAt: Date
  },
  { timestamps: true }
);

orderSchema.index({ restaurantId: 1, status: 1 });
orderSchema.index({ passengerId: 1 });
orderSchema.index({ stationId: 1 });
orderSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Order', orderSchema);
