# TrainMeal – Smart Food Delivery for Train Passengers

**RailBite** is a mobile application that allows train passengers to order fresh, hygienic food from nearby restaurants at upcoming railway stations and get it delivered directly to their seat.

## 🎯 Project Overview

- **Target Users**: Train passengers, Restaurants/Hotels/Dhabas, Delivery staff, Admin
- **MVP Scope**: Fast, lean, and cost-effective
- **Launch Vision**: Serve 1-2 stations initially with 3-5 restaurants per station

---

## 📱 Tech Stack (MVP)

### Frontend
- **Passenger App**: React Native (iOS/Android)
- **Restaurant Dashboard**: React.js
- **Admin Dashboard**: React.js

### Backend
- **Server**: Node.js + Express.js
- **Database**: MongoDB Atlas (or PostgreSQL)
- **Authentication**: JWT (JSON Web Tokens)
- **Notifications**: Firebase Cloud Messaging (FCM)
- **Payments**: Razorpay
- **Storage**: AWS S3 (for images)
- **Hosting**: Render/Railway/AWS EC2

---

## 📂 Project Structure

```
TrainMeal/
├── backend/                          # Node.js + Express API
│   ├── src/
│   │   ├── routes/                  # API endpoint definitions
│   │   ├── controllers/             # Business logic handlers
│   │   ├── models/                  # MongoDB/PostgreSQL schemas
│   │   ├── middleware/              # Auth, validation, error handling
│   │   ├── utils/                   # Helper functions
│   │   └── config/                  # Database, Firebase, etc.
│   ├── .env.example                 # Environment variables template
│   ├── package.json
│   └── server.js                    # Entry point
│
├── passenger-app/                    # React Native App
│   ├── src/
│   │   ├── screens/                 # App screens
│   │   ├── components/              # Reusable components
│   │   ├── navigation/              # Navigation setup
│   │   ├── services/                # API calls
│   │   ├── context/                 # Global state management
│   │   └── assets/                  # Images, fonts
│   ├── app.json
│   └── package.json
│
├── restaurant-dashboard/             # React.js Web App
│   ├── src/
│   │   ├── pages/                   # Pages
│   │   ├── components/              # Reusable components
│   │   ├── services/                # API calls
│   │   ├── context/                 # Global state
│   │   └── assets/
│   ├── public/
│   └── package.json
│
├── admin-dashboard/                  # React.js Web App
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   ├── context/
│   │   └── assets/
│   ├── public/
│   └── package.json
│
├── docs/                             # Documentation
│   ├── API_DOCUMENTATION.md
│   ├── DATABASE_SCHEMA.md
│   ├── SETUP_GUIDE.md
│   ├── WORKFLOW.md
│   └── BUSINESS_MODEL.md
│
└── README.md                         # This file
```

---

## 🚀 MVP Features

### 🔵 Passenger App
- ✅ Enter train number, coach & seat number
- ✅ View upcoming stations
- ✅ Browse restaurants at selected station
- ✅ View restaurant menus
- ✅ Add items to cart
- ✅ Place order (COD / Prepaid via Razorpay)
- ✅ Real-time order tracking
- ✅ Push notifications (Order accepted, Delivery en route, etc.)

### 🟢 Restaurant Dashboard
- ✅ Login & profile management
- ✅ Receive and accept/reject orders
- ✅ Update order status (Preparing → Ready → Delivered)
- ✅ Manage menu items
- ✅ Assign delivery staff
- ✅ View daily orders & earnings

### 🔴 Admin Panel
- ✅ Manage stations
- ✅ Manage restaurants
- ✅ Manage restaurant menus
- ✅ View all orders & analytics
- ✅ Approve restaurant registrations
- ✅ Monitor platform operations

---

## 📊 Business Model (MVP)

### Revenue per Order
| Component | Amount |
|-----------|--------|
| Commission (20%) | Variable |
| Delivery Charge | ₹20 |
| Platform Fee | ₹3 |
| **Estimated per order profit** | **₹63** |

### Projected Revenue (MVP)
- 30 orders/day (1 restaurant) = ₹1,890/day = **₹57,000/month**
- With 3-5 restaurants per station: Profit scales significantly

---

## 🔧 Setup Instructions

### Prerequisites
- Node.js v16+ and npm
- MongoDB Atlas account (or PostgreSQL)
- Firebase project setup
- Razorpay account
- AWS S3 bucket

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Fill in your environment variables
npm run dev
```

### Passenger App Setup
```bash
cd passenger-app
npm install
# For iOS: npx react-native run-ios
# For Android: npx react-native run-android
```

### Restaurant Dashboard Setup
```bash
cd restaurant-dashboard
npm install
npm start
```

### Admin Dashboard Setup
```bash
cd admin-dashboard
npm install
npm start
```

---

## 📋 Database Schema (MVP)

### Core Collections/Tables
1. **Users** - Passenger profiles
2. **Restaurants** - Restaurant details & menus
3. **MenuItems** - Dish information
4. **Stations** - Train stations with arrival times
5. **Orders** - Order records
6. **OrderItems** - Items in each order
7. **DeliveryStaff** - Restaurant delivery personnel
8. **Admin** - Admin user accounts

See `docs/DATABASE_SCHEMA.md` for complete ERD.

---

## 🔐 Key MVP Constraints

✔ **1-2 stations** initially
✔ **Restaurant-staff delivery** only (no external delivery partners)
✔ **Manual train data** input
✔ **Pre-selected restaurants** (manual onboarding)
✔ **No AI/ML** features
✔ **Basic live tracking** (optional)

---

## 📞 API Endpoints (Overview)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | User registration |
| POST | `/auth/login` | User login |
| GET | `/stations/:trainId` | Get upcoming stations |
| GET | `/restaurants/:stationId` | Get restaurants at station |
| GET | `/restaurants/:id/menu` | Get restaurant menu |
| POST | `/orders` | Create order |
| GET | `/orders/:id` | Get order details |
| PATCH | `/orders/:id/status` | Update order status |
| GET | `/orders/:id/tracking` | Real-time order tracking |

See `docs/API_DOCUMENTATION.md` for complete API reference.

---

## 🎨 UI/UX Flow

### Passenger App Screens
1. **Splash Screen** - App branding
2. **Train Details** - Enter train number, coach, seat
3. **Upcoming Stations** - Select delivery station
4. **Restaurant List** - Browse restaurants with ratings
5. **Menu Screen** - View dishes with images & prices
6. **Cart** - Review order total
7. **Payment** - COD or Razorpay
8. **Order Tracking** - Real-time status updates

---

## 🚦 Development Workflow

1. **Clone & Setup** - Follow setup instructions
2. **Backend First** - Start with API development
3. **Database Migration** - Run seed scripts
4. **Frontend Integration** - Connect React apps to APIs
5. **Testing** - Unit & integration tests
6. **Deployment** - Push to staging, then production

---

## 📝 Useful Documentation

- `docs/SETUP_GUIDE.md` - Detailed setup instructions
- `docs/DATABASE_SCHEMA.md` - Complete ER diagram
- `docs/API_DOCUMENTATION.md` - All REST API endpoints
- `docs/WORKFLOW.md` - End-to-end user flows
- `docs/BUSINESS_MODEL.md` - Detailed revenue model

---

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

## 📄 License

MIT License - Use freely with attribution.

---

## ❓ Questions?

Refer to the `docs/` folder for comprehensive documentation or reach out to the development team.

**Let's deliver great food on trains!** 🚂🍕
