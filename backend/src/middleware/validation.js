/**
 * Validation Middleware
 * Handles request body validation and error formatting
 */

const { validationResult, body, param, query } = require('express-validator');

/**
 * Validation error handler middleware
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      status: 'error',
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg,
        value: err.value
      }))
    });
  }
  next();
};

/**
 * Common Validation Rules
 */
const validationRules = {
  // User Registration
  registerUser: [
    body('firstName')
      .trim()
      .notEmpty().withMessage('First name is required')
      .isLength({ min: 2, max: 50 }).withMessage('First name must be 2-50 characters'),
    body('lastName')
      .trim()
      .notEmpty().withMessage('Last name is required')
      .isLength({ min: 2, max: 50 }).withMessage('Last name must be 2-50 characters'),
    body('email')
      .trim()
      .isEmail().withMessage('Invalid email format')
      .normalizeEmail(),
    body('phoneNumber')
      .matches(/^[0-9]{10}$/).withMessage('Phone number must be 10 digits'),
    body('password')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
      .withMessage('Password must contain uppercase, lowercase, and number'),
    body('userType')
      .isIn(['passenger', 'restaurant_admin', 'delivery_staff'])
      .withMessage('Invalid user type')
  ],

  // User Login
  loginUser: [
    body('email')
      .trim()
      .isEmail().withMessage('Invalid email format')
      .normalizeEmail(),
    body('password')
      .notEmpty().withMessage('Password is required')
  ],

  // Create Order
  createOrder: [
    body('trainNumber')
      .trim()
      .notEmpty().withMessage('Train number is required')
      .isLength({ min: 1, max: 20 }).withMessage('Invalid train number'),
    body('coachNumber')
      .trim()
      .notEmpty().withMessage('Coach number is required'),
    body('seatNumber')
      .trim()
      .notEmpty().withMessage('Seat number is required'),
    body('restaurantId')
      .isMongoId().withMessage('Invalid restaurant ID'),
    body('stationId')
      .isMongoId().withMessage('Invalid station ID'),
    body('items')
      .isArray({ min: 1 }).withMessage('Order must contain at least 1 item'),
    body('items.*.menuItemId')
      .isMongoId().withMessage('Invalid menu item ID'),
    body('items.*.quantity')
      .isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
    body('paymentMethod')
      .isIn(['cod', 'razorpay']).withMessage('Invalid payment method')
  ],

  // Pagination
  pagination: [
    query('page')
      .optional()
      .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1-100')
  ]
};

module.exports = {
  handleValidationErrors,
  validationRules
};
