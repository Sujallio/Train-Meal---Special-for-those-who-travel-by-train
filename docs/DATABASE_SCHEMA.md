# TrainMeal Database Schema & ERD

## Overview
This document outlines the complete database schema for TrainMeal MVP using MongoDB (NoSQL).

---

## Database Collections

### 1. Users Collection
**Purpose**: Store passenger information

```javascript
{
  _id: ObjectId,
  firstName: String,
  lastName: String,
  email: String (unique),
  phoneNumber: String (unique),
  password: String (hashed),
  userType: Enum ['passenger', 'restaurant_admin', 'delivery_staff', 'platform_admin'],
  profilePhoto: String (URL),
  createdAt: Date,
  updatedAt: Date,
  isActive: Boolean,
  isVerified: Boolean,
  verificationToken: String (optional),
  resetPasswordToken: String (optional),
  resetPasswordExpiry: Date (optional)
}
```

---

### 2. Restaurants Collection
**Purpose**: Store restaurant/hotel/dhaba information

```javascript
{
  _id: ObjectId,
  name: String,
  adminUserId: ObjectId (FK → Users),
  email: String,
  phoneNumber: String,
  description: String,
  cuisineType: [String] ('Vegetarian', 'Non-Vegetarian', 'Mixed', 'Indian', 'Chinese', 'Continental', etc.),
  
  // Location & Availability
  stationIds: [ObjectId] (FK → Stations),
  address: String,
  openingTime: String (HH:MM format),
  closingTime: String (HH:MM format),
  
  // Recognition
  rating: Float (0-5),
  hygieneBadge: Boolean,
  verificationStatus: Enum ['pending', 'verified', 'rejected'],
  
  // Media
  logo: String (URL),
  bannerImage: String (URL),
  
  // Financial
  accountNumber: String (encrypted),
  bankName: String,
  ifscCode: String,
  totalEarnings: Float,
  
  // Status
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

---

### 3. MenuItems Collection
**Purpose**: Store dishes offered by restaurants

```javascript
{
  _id: ObjectId,
  restaurantId: ObjectId (FK → Restaurants),
  name: String,
  description: String,
  category: String ('Appetizer', 'Main Course', 'Dessert', 'Beverage', 'Combo', etc.),
  price: Float,
  
  // Variants (e.g., Small, Medium, Large)
  variants: [
    {
      name: String,
      priceMultiplier: Float,
      available: Boolean
    }
  ],
  
  // Additional info
  isVegetarian: Boolean,
  isVegan: Boolean,
  containsAllergens: [String],
  preparationTime: Number (minutes),
  availabilityStatus: Enum ['available', 'unavailable', 'limited'],
  
  // Media
  image: String (URL),
  
  // Inventory
  stockQuantity: Number (optional),
  
  createdAt: Date,
  updatedAt: Date
}
```

---

### 4. Stations Collection
**Purpose**: Store railway station information

```javascript
{
  _id: ObjectId,
  stationCode: String (unique),
  stationName: String,
  stationType: Enum ['major', 'minor', 'halt'],
  
  // Location
  latitude: Float,
  longitude: Float,
  state: String,
  city: String,
  
  // Restaurant Association
  restaurantIds: [ObjectId] (FK → Restaurants),
  
  // Status
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

---

### 5. Orders Collection
**Purpose**: Store order records

```javascript
{
  _id: ObjectId,
  
  // Passenger & Train Info
  passengerId: ObjectId (FK → Users),
  trainNumber: String,
  coachNumber: String,
  seatNumber: String,
  
  // Restaurant & Delivery
  restaurantId: ObjectId (FK → Restaurants),
  stationId: ObjectId (FK → Stations),
  deliveryStaffId: ObjectId (FK → DeliveryStaff, optional),
  
  // Order Details
  totalAmount: Float,
  commission: Float (20% of item total),
  deliveryCharge: Float (₹20),
  platformFee: Float (₹3),
  finalAmount: Float,
  
  // Status
  orderStatus: Enum [
    'pending',
    'accepted',
    'rejected',
    'preparing',
    'ready',
    'in_delivery',
    'delivered',
    'cancelled'
  ],
  
  // Payment
  paymentMethod: Enum ['cod', 'razorpay'],
  paymentStatus: Enum ['pending', 'completed', 'failed', 'refunded'],
  paymentId: String (Razorpay transaction ID, optional),
  
  // Timeline
  createdAt: Date,
  acceptedAt: Date (optional),
  deliveredAt: Date (optional),
  updatedAt: Date,
  
  // Additional
  specialInstructions: String,
  cancelReason: String (optional),
  
  // Rating (Future)
  rating: Number (1-5, optional)
}
```

---

### 6. OrderItems Collection
**Purpose**: Store line items for each order

```javascript
{
  _id: ObjectId,
  orderId: ObjectId (FK → Orders),
  menuItemId: ObjectId (FK → MenuItems),
  
  // Item Details
  itemName: String,
  quantity: Number,
  pricePerUnit: Float,
  totalPrice: Float,
  variant: String (optional),
  specialRequests: String (optional),
  
  createdAt: Date
}
```

---

### 7. DeliveryStaff Collection
**Purpose**: Store delivery personnel information

```javascript
{
  _id: ObjectId,
  userId: ObjectId (FK → Users),
  restaurantId: ObjectId (FK → Restaurants),
  
  // Personal Info
  name: String,
  phoneNumber: String,
  profilePhoto: String (URL),
  
  // Identification
  licenseNumber: String,
  licenseExpiry: Date,
  aadharNumber: String (encrypted),
  
  // Rating & Performance
  averageRating: Float (0-5),
  totalDeliveries: Number,
  
  // Status
  isActive: Boolean,
  isAvailable: Boolean,
  
  // Current Location (Real-time)
  currentLat: Float (optional),
  currentLong: Float (optional),
  lastUpdatedAt: Date (optional),
  
  createdAt: Date,
  updatedAt: Date
}
```

---

### 8. Admin Collection
**Purpose**: Store admin user information

```javascript
{
  _id: ObjectId,
  userId: ObjectId (FK → Users),
  role: Enum ['super_admin', 'moderator', 'support'],
  permissions: [String],
  
  // Activity Log
  lastLoginAt: Date,
  loginAttempts: Number,
  
  createdAt: Date,
  updatedAt: Date
}
```

---

### 9. Notifications Collection (Optional)
**Purpose**: Store notification records

```javascript
{
  _id: ObjectId,
  userId: ObjectId (FK → Users),
  type: Enum ['order_status', 'payment', 'promo', 'alert'],
  title: String,
  message: String,
  relatedOrderId: ObjectId (FK → Orders, optional),
  isRead: Boolean,
  createdAt: Date
}
```

---

### 10. Transactions Collection (Optional)
**Purpose**: Track all financial transactions

```javascript
{
  _id: ObjectId,
  
  transactionType: Enum ['payment', 'refund', 'payout', 'commission'],
  
  // Parties Involved
  orderId: ObjectId (FK → Orders, optional),
  fromUserId: ObjectId (FK → Users),
  toUserId: ObjectId (FK → Users, optional),
  restaurantId: ObjectId (FK → Restaurants, optional),
  
  // Amount Details
  amount: Float,
  currency: String,
  
  // Payment Gateway
  paymentGateway: String ('razorpay', 'bank_transfer'),
  referenceId: String (external transaction ID),
  
  // Status
  status: Enum ['pending', 'success', 'failed'],
  
  // Metadata
  description: String,
  metadata: Object,
  
  createdAt: Date,
  updatedAt: Date
}
```

---

## Entity Relationship Diagram (ERD)

```
                    Users
                      |
        +----------+--+--+----------+
        |          |     |          |
        v          v     v          v
    Passengers  Admins  Restaurants  DeliveryStaff
                              |
                              v
                          MenuItems
                              
    Orders
      |
      +---> Passengers (Users)
      |
      +---> Restaurants
      |
      +---> Stations
      |
      +---> DeliveryStaff
      |
      v
    OrderItems
      |
      +---> MenuItems
      
Stations
   |
   +---> Restaurants (many-to-many)
```

---

## Indexes (Performance Optimization)

### Recommended Indexes

```javascript
// Users Collection
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ phoneNumber: 1 }, { unique: true });
db.users.createIndex({ userType: 1 });
db.users.createIndex({ createdAt: -1 });

// Restaurants Collection
db.restaurants.createIndex({ adminUserId: 1 });
db.restaurants.createIndex({ stationIds: 1 });
db.restaurants.createIndex({ verificationStatus: 1 });

// Orders Collection
db.orders.createIndex({ passengerId: 1, createdAt: -1 });
db.orders.createIndex({ restaurantId: 1, createdAt: -1 });
db.orders.createIndex({ orderStatus: 1 });
db.orders.createIndex({ stationId: 1 });
db.orders.createIndex({ trainNumber: 1 });

// OrderItems Collection
db.orderItems.createIndex({ orderId: 1 });
db.orderItems.createIndex({ menuItemId: 1 });

// MenuItems Collection
db.menuitems.createIndex({ restaurantId: 1 });
db.menuitems.createIndex({ category: 1 });
```

---

## Data Type Specifications

| Type | Storage | Example |
|------|---------|---------|
| ObjectId | 12 bytes | `ObjectId("507f1f77bcf86cd799439011")` |
| String | UTF-8 | `"North Express"` |
| Number (Float) | 64-bit | `499.99` |
| Boolean | 1 byte | `true` |
| Date | 64-bit | `2024-01-15T10:30:00Z` |
| Enum | String | `"delivered"` |
| Array | Variable | `["veg", "non-veg"]` |

---

## Migration Strategy

1. **Phase 1**: Create core collections (Users, Restaurants, MenuItems, Stations, Orders)
2. **Phase 2**: Add supporting collections (DeliveryStaff, Admin, OrderItems)
3. **Phase 3**: Add optional collections (Notifications, Transactions)
4. **Phase 4**: Create indexes for performance

---

## Notes

- All sensitive data (passwords, account numbers, Aadhar) should be encrypted at rest
- Use MongoDB ObjectId for referential integrity
- Implement proper validation at both schema and application levels
- Regular backup strategy should be in place
- Archive old orders (>1 year) for performance
