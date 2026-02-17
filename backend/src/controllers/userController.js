/**
 * Users Controller
 * Handles user profile and management operations
 */

const { users } = require('./authController');

const getProfile = (req, res) => {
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
      createdAt: user.createdAt,
      addresses: user.addresses || [],
      preferences: user.preferences || {
        notifications: true,
        emailUpdates: true,
        smsAlerts: false
      }
    }
  });
};

const updateProfile = (req, res) => {
  const userIndex = users.findIndex(u => u.id === req.user.id);

  if (userIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'User not found'
    });
  }

  const { firstName, lastName, phoneNumber, addresses, preferences } = req.body;

  if (firstName) users[userIndex].firstName = firstName;
  if (lastName) users[userIndex].lastName = lastName;
  if (phoneNumber) users[userIndex].phoneNumber = phoneNumber;
  if (addresses) users[userIndex].addresses = addresses;
  if (preferences) users[userIndex].preferences = preferences;
  if (firstName || lastName) {
    users[userIndex].name = (firstName || users[userIndex].firstName) + ' ' + (lastName || users[userIndex].lastName);
  }

  res.status(200).json({
    status: 'success',
    message: 'Profile updated successfully',
    data: {
      id: users[userIndex].id,
      email: users[userIndex].email,
      firstName: users[userIndex].firstName,
      lastName: users[userIndex].lastName,
      name: users[userIndex].name,
      phoneNumber: users[userIndex].phoneNumber,
      isActive: users[userIndex].isActive
    }
  });
};

const updatePassword = (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = users.find(u => u.id === req.user.id);

  if (!user) {
    return res.status(404).json({
      status: 'error',
      message: 'User not found'
    });
  }

  if (user.password !== currentPassword) {
    return res.status(400).json({
      status: 'error',
      message: 'Current password is incorrect'
    });
  }

  user.password = newPassword;

  res.status(200).json({
    status: 'success',
    message: 'Password updated successfully'
  });
};

const getUserById = (req, res) => {
  const { id } = req.params;
  const user = users.find(u => u.id === id);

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

const updateUser = (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'User not found'
    });
  }

  const allowed = ['firstName', 'lastName', 'phoneNumber', 'isActive', 'userType'];
  allowed.forEach(field => {
    if (updates[field] !== undefined) {
      users[userIndex][field] = updates[field];
    }
  });

  if (updates.firstName || updates.lastName) {
    users[userIndex].name = users[userIndex].firstName + ' ' + users[userIndex].lastName;
  }

  res.status(200).json({
    status: 'success',
    message: 'User updated successfully',
    data: users[userIndex]
  });
};

const disableUser = (req, res) => {
  const { id } = req.params;
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'User not found'
    });
  }

  users[userIndex].isActive = false;

  res.status(200).json({
    status: 'success',
    message: 'User disabled successfully',
    data: users[userIndex]
  });
};

module.exports = {
  getProfile,
  updateProfile,
  updatePassword,
  getUserById,
  updateUser,
  disableUser
};
