/**
 * Authentication Controller
 * Handles login and registration with proper JWT tokens
 */

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// In-memory user store for demo (replace with MongoDB when ready)
let users = [
  {
    id: 'rest_001',
    email: 'restaurant@trainmeal.com',
    password: 'restaurant123',
    firstName: 'Test',
    lastName: 'Restaurant',
    name: 'Test Restaurant',
    userType: 'restaurant',
    phoneNumber: '9876543210',
    isActive: true,
    createdAt: '2024-01-15T00:00:00.000Z'
  },
  {
    id: 'admin_001',
    email: 'admin@trainmeal.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    name: 'Admin User',
    userType: 'admin',
    phoneNumber: '9876543211',
    isActive: true,
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: 'pass_001',
    email: 'passenger@trainmeal.com',
    password: 'passenger123',
    firstName: 'Test',
    lastName: 'Passenger',
    name: 'Test Passenger',
    userType: 'passenger',
    phoneNumber: '9876543212',
    isActive: true,
    createdAt: '2024-02-01T00:00:00.000Z'
  }
];

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      userType: user.userType,
      name: user.name
    },
    process.env.JWT_SECRET || 'trainmeal_super_secret_jwt_key_2024_development',
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );
};

const handleLogin = (req, res) => {
  const { email, password, userType } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      status: 'error',
      message: 'Email and password are required'
    });
  }

  // Find user by email
  const user = users.find(u => u.email === email);

  if (!user || user.password !== password) {
    return res.status(401).json({
      status: 'error',
      message: 'Invalid email or password'
    });
  }

  // If userType specified, verify it matches
  if (userType) {
    const typeMap = {
      'restaurant': 'restaurant',
      'admin': 'admin',
      'passenger': 'passenger',
      'platform_admin': 'admin',
      'restaurant_admin': 'restaurant'
    };
    const expectedType = typeMap[userType] || userType;
    if (user.userType !== expectedType) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials for this user type'
      });
    }
  }

  const token = generateToken(user);

  res.status(200).json({
    status: 'success',
    message: 'Login successful',
    token,
    user: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      name: user.name,
      userType: user.userType,
      phoneNumber: user.phoneNumber,
      isActive: user.isActive
    }
  });
};

const handleRegister = (req, res) => {
  const { email, password, firstName, lastName, phoneNumber, userType } = req.body;

  if (!email || !password || !firstName || !lastName) {
    return res.status(400).json({
      status: 'error',
      message: 'All fields are required'
    });
  }

  // Check if email already exists
  if (users.find(u => u.email === email)) {
    return res.status(400).json({
      status: 'error',
      message: 'Email already registered'
    });
  }

  const newUser = {
    id: 'user_' + Date.now(),
    email,
    password, // In production, hash this
    firstName,
    lastName,
    name: firstName + ' ' + lastName,
    phoneNumber: phoneNumber || '',
    userType: userType || 'passenger',
    isActive: true,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);

  const token = generateToken(newUser);

  res.status(201).json({
    status: 'success',
    message: 'User registered successfully',
    token,
    user: {
      id: newUser.id,
      email: newUser.email,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      name: newUser.name,
      phoneNumber: newUser.phoneNumber,
      userType: newUser.userType
    }
  });
};

const getCurrentUser = (req, res) => {
  const user = users.find(u => u.id === req.user.id);

  if (!user) {
    return res.status(404).json({
      status: 'error',
      message: 'User not found'
    });
  }

  res.status(200).json({
    status: 'success',
    data: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      name: user.name,
      userType: user.userType,
      phoneNumber: user.phoneNumber,
      isActive: user.isActive,
      createdAt: user.createdAt
    }
  });
};

// Export users array so other controllers can access it
module.exports = {
  handleLogin,
  handleRegister,
  getCurrentUser,
  users
};
