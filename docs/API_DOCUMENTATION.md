# TrainMeal REST API Documentation

## Base URL
```
Development: http://localhost:5000/api/v1
Production: https://api.trainmeal.com/api/v1
```

## Authentication
All endpoints (except login/register) require JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

---

## 📋 API Endpoints Reference

### 1. Authentication Routes
**Base Path**: `/auth`

#### Register User
```
POST /auth/register
Content-Type: application/json

Request Body:
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phoneNumber": "+919876543210",
  "password": "SecurePassword123!",
  "userType": "passenger"  // or "restaurant_admin", "delivery_staff"
}

Response (201):
{
  "status": "success",
  "message": "Registration successful. Verification email sent.",
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "userType": "passenger"
  }
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

Request Body:
{
  "email": "john@example.com",
  "password": "SecurePassword123!"
}

Response (200):
{
  "status": "success",
  "data": {
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "userType": "passenger"
    }
  }
}
```

#### Refresh Token
```
POST /auth/refresh
Content-Type: application/json

Request Body:
{
  "refreshToken": "eyJhbGc..."
}

Response (200):
{
  "status": "success",
  "data": {
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

#### Logout
```
POST /auth/logout
Authorization: Bearer <jwt_token>

Response (200):
{
  "status": "success",
  "message": "Logged out successfully"
}
```

---

### 2. Stations Routes
**Base Path**: `/stations`

#### Get All Stations
```
GET /stations
Query Parameters:
  ?page=1&limit=10
  ?city=Delhi
  ?state=Maharashtra

Response (200):
{
  "status": "success",
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "stationCode": "NDLS",
      "stationName": "New Delhi",
      "stationType": "major",
      "latitude": 28.5431,
      "longitude": 77.1161,
      "city": "Delhi",
      "state": "Delhi",
      "restaurantCount": 12,
      "isActive": true
    }
  ],
  "pagination": {
    "total": 5,
    "page": 1,
    "limit": 10
  }
}
```

#### Get Station Details
```
GET /stations/:stationId

Response (200):
{
  "status": "success",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "stationCode": "NDLS",
    "stationName": "New Delhi",
    "stationType": "major",
    "latitude": 28.5431,
    "longitude": 77.1161,
    "city": "Delhi",
    "state": "Delhi",
    "restaurants": [
      {
        "id": "507f1f77bcf86cd799439012",
        "name": "Hotel Paradise",
        "rating": 4.5,
        "hygieneBadge": true
      }
    ]
  }
}
```

---

### 3. Train Routes
**Base Path**: `/trains` (Optional - for retrieving upcoming stations)

#### Get Upcoming Stations for Train
```
GET /trains/:trainNumber/stations
Query Parameters:
  ?currentStation=NDLS
  ?nextStations=3

Response (200):
{
  "status": "success",
  "data": {
    "trainNumber": "12001",
    "trainName": "Shatabdi Express",
    "currentStation": {
      "stationCode": "NDLS",
      "stationName": "New Delhi",
      "arrivalTime": "08:30"
    },
    "upcomingStations": [
      {
        "stationCode": "GZB",
        "stationName": "Ghaziabad",
        "arrivalTime": "09:15",
        "departureTime": "09:20"
      },
      {
        "stationCode": "MZH",
        "stationName": "Moradabad",
        "arrivalTime": "10:45",
        "departureTime": "10:50"
      }
    ]
  }
}
```

---

### 4. Restaurants Routes
**Base Path**: `/restaurants`

#### Get Restaurants at Station
```
GET /restaurants?stationId=507f1f77bcf86cd799439011
Query Parameters:
  ?cuisineType=Vegetarian
  ?minRating=4
  ?sortBy=rating  // or "deliveryTime"

Response (200):
{
  "status": "success",
  "data": [
    {
      "id": "507f1f77bcf86cd799439012",
      "name": "Hotel Paradise",
      "description": "5-star multi-cuisine restaurant",
      "cuisineType": ["Vegetarian", "Indian"],
      "rating": 4.5,
      "hygieneBadge": true,
      "logo": "https://s3.amazonaws.com/...",
      "openingTime": "06:00",
      "closingTime": "23:00",
      "averageDeliveryTime": 15,
      "minOrderValue": 200
    }
  ]
}
```

#### Get Restaurant Details
```
GET /restaurants/:restaurantId

Response (200):
{
  "status": "success",
  "data": {
    "id": "507f1f77bcf86cd799439012",
    "name": "Hotel Paradise",
    "description": "5-star multi-cuisine restaurant",
    "cuisineType": ["Vegetarian", "Indian"],
    "rating": 4.5,
    "reviewCount": 142,
    "hygieneBadge": true,
    "logo": "https://s3.amazonaws.com/...",
    "bannerImage": "https://s3.amazonaws.com/...",
    "openingTime": "06:00",
    "closingTime": "23:00",
    "address": "123 Railway Road, Delhi"
  }
}
```

---

### 5. Menu Routes
**Base Path**: `/restaurants/:restaurantId/menu`

#### Get Restaurant Menu
```
GET /restaurants/:restaurantId/menu
Query Parameters:
  ?category=Appetizer
  ?sort=price

Response (200):
{
  "status": "success",
  "data": [
    {
      "id": "507f1f77bcf86cd799439013",
      "name": "Paneer Tikka",
      "description": "Cottage cheese marinated in spices",
      "category": "Appetizer",
      "price": 250,
      "isVegetarian": true,
      "preparationTime": 15,
      "image": "https://s3.amazonaws.com/...",
      "availabilityStatus": "available",
      "variants": []
    },
    {
      "id": "507f1f77bcf86cd799439014",
      "name": "Butter Chicken",
      "category": "Main Course",
      "price": 350,
      "isVegetarian": false,
      "preparationTime": 20,
      "image": "https://s3.amazonaws.com/...",
      "availabilityStatus": "available",
      "variants": [
        {
          "name": "Half Kg",
          "priceMultiplier": 1.0,
          "available": true
        },
        {
          "name": "Full Kg",
          "priceMultiplier": 1.8,
          "available": true
        }
      ]
    }
  ]
}
```

---

### 6. Orders Routes
**Base Path**: `/orders`

#### Create Order
```
POST /orders
Authorization: Bearer <jwt_token>
Content-Type: application/json

Request Body:
{
  "trainNumber": "12001",
  "coachNumber": "A1",
  "seatNumber": "45",
  "restaurantId": "507f1f77bcf86cd799439012",
  "stationId": "507f1f77bcf86cd799439011",
  "items": [
    {
      "menuItemId": "507f1f77bcf86cd799439013",
      "quantity": 2,
      "variant": null,
      "specialRequests": "Less spicy"
    }
  ],
  "paymentMethod": "razorpay",  // or "cod"
  "specialInstructions": "Please deliver before 10:00 AM"
}

Response (201):
{
  "status": "success",
  "message": "Order placed successfully",
  "data": {
    "orderId": "507f1f77bcf86cd799439015",
    "orderNumber": "TM-20240115-001",
    "totalAmount": 500,
    "commission": 100,
    "deliveryCharge": 20,
    "platformFee": 3,
    "finalAmount": 623,
    "orderStatus": "pending",
    "paymentStatus": "pending",
    "razorpayOrderId": "order_KBkp1...",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Get Order Details
```
GET /orders/:orderId
Authorization: Bearer <jwt_token>

Response (200):
{
  "status": "success",
  "data": {
    "orderId": "507f1f77bcf86cd799439015",
    "orderNumber": "TM-20240115-001",
    "passenger": {
      "name": "John Doe",
      "phoneNumber": "+919876543210",
      "coach": "A1",
      "seat": "45"
    },
    "restaurant": {
      "id": "507f1f77bcf86cd799439012",
      "name": "Hotel Paradise",
      "phoneNumber": "+911122334455"
    },
    "station": {
      "stationCode": "GZB",
      "stationName": "Ghaziabad",
      "arrivalTime": "09:15"
    },
    "items": [
      {
        "itemName": "Paneer Tikka",
        "quantity": 2,
        "pricePerUnit": 250,
        "totalPrice": 500
      }
    ],
    "totals": {
      "itemTotal": 500,
      "commission": 100,
      "deliveryCharge": 20,
      "platformFee": 3,
      "finalAmount": 623
    },
    "orderStatus": "accepted",
    "paymentStatus": "completed",
    "deliveryStaff": {
      "name": "Raj Kumar",
      "phoneNumber": "+919999888777",
      "currentLocation": {
        "lat": 28.54,
        "long": 77.12
      }
    },
    "timeline": {
      "orderedAt": "2024-01-15T10:30:00Z",
      "acceptedAt": "2024-01-15T10:35:00Z",
      "preparingAt": "2024-01-15T10:40:00Z"
    }
  }
}
```

#### Get User Orders
```
GET /orders
Authorization: Bearer <jwt_token>
Query Parameters:
  ?status=delivered
  ?page=1&limit=10
  ?startDate=2024-01-01&endDate=2024-01-31

Response (200):
{
  "status": "success",
  "data": [
    {
      "orderId": "507f1f77bcf86cd799439015",
      "orderNumber": "TM-20240115-001",
      "restaurantName": "Hotel Paradise",
      "finalAmount": 623,
      "orderStatus": "delivered",
      "paymentStatus": "completed",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "total": 15,
    "page": 1,
    "limit": 10
  }
}
```

#### Update Order Status (Restaurant)
```
PATCH /orders/:orderId/status
Authorization: Bearer <jwt_token>
Content-Type: application/json

Request Body:
{
  "orderStatus": "preparing"  // or "ready", "in_delivery", "delivered"
}

Response (200):
{
  "status": "success",
  "message": "Order status updated",
  "data": {
    "orderId": "507f1f77bcf86cd799439015",
    "orderStatus": "preparing",
    "updatedAt": "2024-01-15T10:40:00Z"
  }
}
```

#### Cancel Order
```
PATCH /orders/:orderId/cancel
Authorization: Bearer <jwt_token>
Content-Type: application/json

Request Body:
{
  "cancelReason": "Want to order from another restaurant"
}

Response (200):
{
  "status": "success",
  "message": "Order cancelled successfully",
  "data": {
    "orderId": "507f1f77bcf86cd799439015",
    "orderStatus": "cancelled",
    "refundAmount": 623
  }
}
```

---

### 7. Payments Routes
**Base Path**: `/payments`

#### Verify Payment
```
POST /payments/verify
Authorization: Bearer <jwt_token>
Content-Type: application/json

Request Body:
{
  "orderId": "507f1f77bcf86cd799439015",
  "razorpayPaymentId": "pay_K7YSXK...",
  "razorpayOrderId": "order_KBkp1...",
  "razorpaySignature": "signature..."
}

Response (200):
{
  "status": "success",
  "message": "Payment verified successfully",
  "data": {
    "orderId": "507f1f77bcf86cd799439015",
    "paymentStatus": "completed",
    "transactionId": "TXN-20240115-001"
  }
}
```

---

### 8. Notifications Routes
**Base Path**: `/notifications`

#### Get User Notifications
```
GET /notifications
Authorization: Bearer <jwt_token>
Query Parameters:
  ?limit=20
  ?isRead=false

Response (200):
{
  "status": "success",
  "data": [
    {
      "id": "507f1f77bcf86cd799439016",
      "type": "order_status",
      "title": "Order Accepted",
      "message": "Your order has been accepted by Hotel Paradise",
      "orderId": "507f1f77bcf86cd799439015",
      "isRead": false,
      "createdAt": "2024-01-15T10:35:00Z"
    }
  ]
}
```

#### Mark Notification as Read
```
PATCH /notifications/:notificationId/read
Authorization: Bearer <jwt_token>

Response (200):
{
  "status": "success",
  "data": {
    "id": "507f1f77bcf86cd799439016",
    "isRead": true
  }
}
```

---

### 9. Admin Routes
**Base Path**: `/admin`

#### Get Dashboard Statistics
```
GET /admin/dashboard
Authorization: Bearer <admin_jwt_token>

Response (200):
{
  "status": "success",
  "data": {
    "todayStats": {
      "totalOrders": 45,
      "totalRevenue": 28350,
      "totalCommission": 5670,
      "averageOrderValue": 630
    },
    "thisMonthStats": {
      "totalOrders": 1200,
      "totalRevenue": 756000,
      "activeRestaurants": 15,
      "activePassengers": 2340
    }
  }
}
```

#### Approve Restaurant
```
PATCH /admin/restaurants/:restaurantId/approve
Authorization: Bearer <admin_jwt_token>
Content-Type: application/json

Request Body:
{
  "status": "verified",
  "remarks": "All documents verified"
}

Response (200):
{
  "status": "success",
  "message": "Restaurant approved"
}
```

---

## Error Responses

### Standard Error Format
```json
{
  "status": "error",
  "message": "Descriptive error message",
  "code": "ERROR_CODE",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Common Status Codes
| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Missing/invalid token |
| 403 | Forbidden - No permission |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 422 | Unprocessable Entity - Validation failed |
| 500 | Internal Server Error |

---

## Rate Limiting

- **Free Tier**: 100 requests per 15 minutes
- **Premium**: Unlimited

Header Response:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1705328400
```

---

## Webhook Events

Firebase Cloud Messaging sends push notifications for:
- Order accepted
- Order rejected
- Delivery staff assigned
- Delivery staff en route
- Train approaching station
- Order delivered

---

## Sample cURL Requests

### Register
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phoneNumber": "+919876543210",
    "password": "SecurePassword123!",
    "userType": "passenger"
  }'
```

### Get Restaurants
```bash
curl -X GET "http://localhost:5000/api/v1/restaurants?stationId=507f1f77bcf86cd799439011" \
  -H "Authorization: Bearer eyJhbGc..."
```

---

## API Versioning

Current version: `v1`
Future versions will be available at `/api/v2`, `/api/v3`, etc.

