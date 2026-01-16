# TrainMeal Frontend Starter Files

This directory contains starter templates for React and React Native applications.

## 📂 Structure

```
├── README.md                 # This file
├── passenger-app/            # React Native (Expo)
│   ├── src/
│   │   ├── screens/         # App screens
│   │   ├── components/      # Reusable components
│   │   ├── services/        # API calls
│   │   ├── navigation/      # Route setup
│   │   └── context/         # State management
│   └── app.json
│
├── restaurant-dashboard/    # React.js Web
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   └── context/
│   └── package.json
│
└── admin-dashboard/         # React.js Web
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   ├── services/
    │   └── context/
    └── package.json
```

## 🚀 Quick Start

### Passenger App
```bash
cd passenger-app
npm install
npm start
```

### Restaurant Dashboard
```bash
cd restaurant-dashboard
npm install
npm start
# Visit http://localhost:3000
```

### Admin Dashboard
```bash
cd admin-dashboard
npm install
npm start
# Visit http://localhost:3001
```

## 📝 Development Guide

### API Service Template
Create `src/services/api.js`:
```javascript
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/v1'
});

// Add token to requests
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
```

### State Management (Zustand)
Create `src/store/index.js`:
```javascript
import { create } from 'zustand';

const useStore = create((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  orders: [],
  setOrders: (orders) => set({ orders })
}));

export default useStore;
```

## 🎨 UI Components to Build

### Common Components
- [ ] AuthLayout
- [ ] Card
- [ ] Button (Primary, Secondary)
- [ ] Input Field
- [ ] Dropdown/Select
- [ ] Loader/Spinner
- [ ] Toast Notifications
- [ ] Modal Dialog

### Passenger App Screens
- [ ] SplashScreen
- [ ] LoginScreen
- [ ] RegisterScreen
- [ ] TrainDetailsScreen
- [ ] StationSelectionScreen
- [ ] RestaurantListScreen
- [ ] MenuScreen
- [ ] CartScreen
- [ ] CheckoutScreen
- [ ] OrderTrackingScreen
- [ ] OrderHistoryScreen
- [ ] ProfileScreen

### Restaurant Dashboard Pages
- [ ] LoginPage
- [ ] DashboardPage
- [ ] OrdersPage
- [ ] MenuManagementPage
- [ ] SettingsPage
- [ ] EarningsPage

### Admin Dashboard Pages
- [ ] DashboardPage
- [ ] RestaurantsPage
- [ ] StationsPage
- [ ] OrdersPage
- [ ] AnalyticsPage
- [ ] UsersPage

## 🔐 Authentication Flow

```javascript
// Login
1. User enters credentials
2. POST /auth/login
3. Get JWT token
4. Store in localStorage
5. Set as default header

// Logout
1. Clear localStorage
2. Remove header
3. Redirect to login
```

## 🛠️ Useful Libraries

### React/React Native
- **react-router-dom** - Routing
- **axios** - HTTP requests
- **zustand** - State management
- **@react-navigation** - Mobile navigation
- **expo** - React Native framework

### UI/Styling
- **Tailwind CSS** - Utility-first CSS
- **Material-UI** - React components
- **React Native Paper** - Mobile components

### Forms
- **react-hook-form** - Form handling
- **yup** - Schema validation
- **formik** - Form state

### Other
- **date-fns** - Date handling
- **lodash** - Utility functions
- **react-query** - Data fetching

## 📋 Checklist

- [ ] Frontend apps scaffolded
- [ ] API service configured
- [ ] State management setup
- [ ] Components created
- [ ] Screens built
- [ ] Navigation configured
- [ ] Authentication integrated
- [ ] Error handling implemented
- [ ] Loading states added
- [ ] Form validation done

---

See `docs/` folder for detailed documentation on API, workflow, and database schema.
