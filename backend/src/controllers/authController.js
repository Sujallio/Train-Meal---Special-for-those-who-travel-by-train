/**
 * Authentication Route Handlers
 */

const handleLogin = (req, res) => {
  const { email, password, userType } = req.body;

  // Demo credentials for testing
  const DEMO_CREDENTIALS = {
    restaurant: {
      email: 'restaurant@trainmeal.com',
      password: 'restaurant123'
    },
    admin: {
      email: 'admin@trainmeal.com',
      password: 'admin123'
    },
    passenger: {
      email: 'passenger@trainmeal.com',
      password: 'passenger123'
    }
  };

  if (!email || !password) {
    return res.status(400).json({
      status: 'error',
      message: 'Email and password are required'
    });
  }

  // Check credentials based on user type
  if (userType === 'restaurant' && email === DEMO_CREDENTIALS.restaurant.email && password === DEMO_CREDENTIALS.restaurant.password) {
    return res.status(200).json({
      status: 'success',
      message: 'Restaurant login successful',
      token: 'restaurant_token_' + Date.now(),
      user: {
        id: 'rest_001',
        email: email,
        name: 'Test Restaurant',
        userType: 'restaurant'
      }
    });
  }

  if (userType === 'admin' && email === DEMO_CREDENTIALS.admin.email && password === DEMO_CREDENTIALS.admin.password) {
    return res.status(200).json({
      status: 'success',
      message: 'Admin login successful',
      token: 'admin_token_' + Date.now(),
      user: {
        id: 'admin_001',
        email: email,
        name: 'Admin User',
        userType: 'admin'
      }
    });
  }

  if (userType === 'passenger' && email === DEMO_CREDENTIALS.passenger.email && password === DEMO_CREDENTIALS.passenger.password) {
    return res.status(200).json({
      status: 'success',
      message: 'Passenger login successful',
      token: 'passenger_token_' + Date.now(),
      user: {
        id: 'pass_001',
        email: email,
        name: 'Test Passenger',
        userType: 'passenger'
      }
    });
  }

  res.status(401).json({
    status: 'error',
    message: 'Invalid credentials'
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

  res.status(201).json({
    status: 'success',
    message: 'User registered successfully',
    user: {
      id: 'user_' + Date.now(),
      email,
      firstName,
      lastName,
      phoneNumber,
      userType: userType || 'passenger'
    }
  });
};

module.exports = {
  handleLogin,
  handleRegister
};


