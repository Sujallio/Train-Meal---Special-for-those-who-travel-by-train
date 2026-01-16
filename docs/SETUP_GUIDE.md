# TrainMeal – Complete Setup Guide

## 📋 Prerequisites

Before starting, ensure you have installed:
- **Node.js** v16+ ([Download](https://nodejs.org/))
- **npm** v8+ (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- **MongoDB Atlas** account ([Sign up](https://www.mongodb.com/cloud/atlas))
- **Firebase** project ([Create](https://firebase.google.com/))
- **AWS Account** for S3 ([Sign up](https://aws.amazon.com/))
- **Razorpay Account** for payments ([Sign up](https://razorpay.com/))

---

## 🔧 Step 1: Clone & Setup Backend

### 1.1 Initialize Backend Project
```bash
cd backend
npm install
```

### 1.2 Create Environment File
```bash
# Copy the template
cp .env.example .env

# Edit .env and fill in your credentials
nano .env  # or edit in VS Code
```

### 1.3 Configure Environment Variables

#### MongoDB Atlas Setup
```
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a cluster (free tier available)
3. Create a database user
4. Whitelist your IP address
5. Get connection string
6. Update MONGO_URI in .env

MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/trainmeal?retryWrites=true&w=majority
```

#### Firebase Setup
```
1. Go to Firebase Console
2. Create new project
3. Go to Settings → Service Accounts
4. Generate new private key
5. Copy credentials to .env

FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
```

#### Razorpay Setup
```
1. Go to Razorpay Dashboard
2. Settings → API Keys
3. Copy Key ID and Key Secret
4. Update .env

RAZORPAY_KEY_ID=key_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=secret_xxxxxxxxxxxx
```

#### AWS S3 Setup
```
1. Go to AWS IAM Console
2. Create new user with S3 permissions
3. Generate access keys
4. Create S3 bucket
5. Update .env

AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_S3_BUCKET=trainmeal-images
```

### 1.4 Start Backend Server
```bash
npm run dev

# Output should show:
# ╔════════════════════════════════════════╗
# ║     TrainMeal Backend Server Started   ║
# ╠════════════════════════════════════════╣
# ║ Port:   5000                           ║
# ║ Environment: development               ║
# ║ URL:    http://localhost:5000          ║
# ╚════════════════════════════════════════╝
```

---

## 🌐 Step 2: Setup Frontend Applications

### 2.1 Passenger App (React Native)

#### Option A: Using Expo (Easier for MVP)
```bash
cd passenger-app

# Create React Native app with Expo
npx create-expo-app .

# Install dependencies
npm install
npm install axios react-navigation react-native-screens react-native-safe-area-context

# Create basic folder structure
mkdir -p src/{screens,components,services,navigation,context,assets}

# Start development server
npm start

# Scan QR code with Expo Go app on your phone
```

#### Option B: Using React Native CLI
```bash
cd passenger-app

# Create project
npx react-native init TrainMealApp

# Install dependencies
npm install

# For iOS
npx react-native run-ios

# For Android
npx react-native run-android
```

### 2.2 Restaurant Dashboard (React.js)

```bash
cd restaurant-dashboard

# Create React app
npx create-react-app .

# Install additional dependencies
npm install axios react-router-dom zustand

# Create folder structure
mkdir -p src/{pages,components,services,context}

# Start development server
npm start

# Open http://localhost:3000
```

### 2.3 Admin Dashboard (React.js)

```bash
cd admin-dashboard

# Create React app
npx create-react-app .

# Install dependencies
npm install axios react-router-dom zustand chart.js react-chartjs-2

# Create folder structure
mkdir -p src/{pages,components,services,context,utils}

# Start development server
npm start

# Open http://localhost:3001 (change port if needed)
```

---

## 🗄️ Step 3: Database Setup

### 3.1 Create MongoDB Collections

```javascript
// Run these commands in MongoDB Compass or mongosh

// Create Users collection
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["email", "phoneNumber", "password", "userType"],
      properties: {
        email: { bsonType: "string" },
        phoneNumber: { bsonType: "string" },
        password: { bsonType: "string" },
        userType: { enum: ["passenger", "restaurant_admin", "delivery_staff", "platform_admin"] },
        firstName: { bsonType: "string" },
        lastName: { bsonType: "string" }
      }
    }
  }
});

// Create Restaurants collection
db.createCollection("restaurants");

// Create Stations collection
db.createCollection("stations");

// Create Orders collection
db.createCollection("orders");

// Create MenuItems collection
db.createCollection("menuitems");

// Create Indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ phoneNumber: 1 }, { unique: true });
db.restaurants.createIndex({ adminUserId: 1 });
db.orders.createIndex({ passengerId: 1, createdAt: -1 });
```

### 3.2 Seed Initial Data (Optional)

Create `backend/scripts/seed.js`:
```javascript
const mongoose = require('mongoose');
const Station = require('../src/models/Station');

const stations = [
  {
    stationCode: 'NDLS',
    stationName: 'New Delhi',
    latitude: 28.5431,
    longitude: 77.1161,
    city: 'Delhi',
    state: 'Delhi'
  },
  {
    stationCode: 'GZB',
    stationName: 'Ghaziabad',
    latitude: 28.6692,
    longitude: 77.4538,
    city: 'Ghaziabad',
    state: 'Uttar Pradesh'
  },
  {
    stationCode: 'MZH',
    stationName: 'Moradabad',
    latitude: 28.8386,
    longitude: 77.7121,
    city: 'Moradabad',
    state: 'Uttar Pradesh'
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    // Clear existing stations
    await Station.deleteMany({});

    // Insert stations
    await Station.insertMany(stations);
    console.log('Stations seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
```

Run seed:
```bash
node scripts/seed.js
```

---

## 🔑 Step 4: Generate JWT Secrets

```bash
# Generate secure random string for JWT_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Output example:
# a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0

# Copy this to .env as JWT_SECRET
```

---

## 🧪 Step 5: Test API Endpoints

### Using Postman

1. **Download Postman** from https://www.postman.com/downloads/
2. **Create New Collection** → TrainMeal API
3. **Test endpoints:**

#### Register User
```
POST http://localhost:5000/api/v1/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phoneNumber": "9876543210",
  "password": "SecurePassword123!",
  "userType": "passenger"
}
```

#### Login
```
POST http://localhost:5000/api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePassword123!"
}
```

#### Get Stations
```
GET http://localhost:5000/api/v1/stations
Authorization: Bearer <JWT_TOKEN>
```

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phoneNumber": "9876543210",
    "password": "SecurePassword123!",
    "userType": "passenger"
  }'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePassword123!"
  }'
```

---

## 📱 Step 6: Mobile App Setup

### For Passenger App

#### Install Required Libraries
```bash
cd passenger-app

npm install \
  axios \
  react-navigation \
  react-native-screens \
  react-native-safe-area-context \
  @react-navigation/native \
  @react-navigation/bottom-tabs \
  react-native-gesture-handler \
  react-native-reanimated \
  @react-native-firebase/app \
  @react-native-firebase/messaging

# For iOS
npx pod-install
```

---

## 🚀 Step 7: Deployment (Coming Soon)

### Backend Deployment (Render/Railway)

```bash
# Create account on https://render.com

# Connect GitHub repo
# Set environment variables
# Deploy
```

### Database Deployment

```bash
# MongoDB Atlas (Already done in Step 3.1)
# No additional setup needed
```

### Frontend Deployment

```bash
# Passenger App → Expo, TestFlight (iOS), Google Play (Android)
# Restaurant Dashboard → Vercel/Netlify
# Admin Dashboard → Vercel/Netlify
```

---

## ✅ Verification Checklist

- [ ] Node.js v16+ installed
- [ ] Backend running on http://localhost:5000
- [ ] MongoDB connected successfully
- [ ] Firebase configured
- [ ] Razorpay credentials set
- [ ] AWS S3 bucket created
- [ ] JWT secrets generated
- [ ] All environment variables filled
- [ ] /health endpoint returns 200
- [ ] Registration endpoint works
- [ ] Login endpoint works
- [ ] Stations can be fetched
- [ ] Restaurant Dashboard starts on http://localhost:3000
- [ ] Admin Dashboard starts on http://localhost:3001
- [ ] Passenger App runs on Expo/Native

---

## 🆘 Troubleshooting

### MongoDB Connection Failed
```
Error: connect ECONNREFUSED 127.0.0.1:27017

Solution:
- Ensure MongoDB Atlas cluster is active
- Check IP whitelist includes your IP
- Verify MONGO_URI is correct
```

### Port Already in Use
```
Error: listen EADDRINUSE :::5000

Solution:
- Kill the process: npx kill-port 5000
- Or change PORT in .env
```

### JWT Token Invalid
```
Error: Invalid token

Solution:
- Ensure JWT_SECRET matches in .env and code
- Check token hasn't expired (7 days)
- Use Bearer prefix: "Bearer token_here"
```

### Firebase Not Initializing
```
Error: Cannot find module 'firebase-admin'

Solution:
npm install firebase-admin
```

---

## 📚 Next Steps

1. **Start developing** using the API endpoints in `docs/API_DOCUMENTATION.md`
2. **Review the workflow** in `docs/WORKFLOW.md`
3. **Check database schema** in `docs/DATABASE_SCHEMA.md`
4. **Build features** according to MVP scope
5. **Write unit tests** for critical functions
6. **Deploy to staging** before production

---

## 📞 Support

For issues or questions:
1. Check the documentation files
2. Review error messages carefully
3. Search GitHub issues
4. Create a new issue with details

**Happy coding! 🚀**
