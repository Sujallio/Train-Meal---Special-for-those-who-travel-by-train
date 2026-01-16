# TrainMeal End-to-End Workflow

## 1️⃣ Passenger Journey (Complete Flow)

### Step 1: App Launch & Train Details Input
```
1. Passenger opens TrainMeal app
2. Enters train number (e.g., "12001")
3. Enters coach number (e.g., "A1")
4. Enters seat number (e.g., "45")
5. Clicks "Proceed"

System validates train details and fetches upcoming stations
```

### Step 2: Select Delivery Station
```
1. App displays next 3 upcoming stations with arrival times
   - Example:
     * Ghaziabad (09:15) - 45 mins away
     * Moradabad (10:45) - 1 hour 15 mins away
     * Varanasi (14:30) - 5 hours away

2. Passenger selects Ghaziabad (closest station)
3. System shows "You have ~45 minutes to order"
```

### Step 3: Browse Restaurants
```
1. System shows restaurants available at Ghaziabad station
2. Each restaurant card displays:
   - Restaurant logo
   - Name & cuisine type
   - Rating (4.5/5)
   - Hygiene badge (if verified)
   - Delivery time estimate (15 mins)
   - Min order value

3. Passenger can filter by:
   - Vegetarian / Non-Veg
   - Price range
   - Rating

4. Passenger selects "Hotel Paradise"
```

### Step 4: View Menu & Add Items
```
1. Menu displays dishes categorized:
   - Appetizers
   - Main Course
   - Desserts
   - Beverages

2. Each dish shows:
   - Dish name & description
   - Price (₹250)
   - Image
   - Prep time (15 mins)
   - Vegetarian/vegan badge

3. Passenger adds items:
   - Paneer Tikka (Qty: 2) - ₹500
   - Butter Chicken (Qty: 1) - ₹350
   - Mango Lassi (Qty: 2) - ₹100
   
4. Cart total: ₹950
```

### Step 5: Review Cart & Checkout
```
1. Cart screen shows:
   - All items with prices
   - Subtotal: ₹950
   - Delivery Charge: ₹20
   - Platform Fee: ₹3
   - Commission (hidden): ₹190 (20%)
   - Final Amount: ₹973

2. Passenger can:
   - Add special instructions: "Extra spicy, no onions"
   - Apply coupon code (MVP: disabled)
   - Choose payment method:
     * Cash on Delivery (COD)
     * Razorpay (Card, UPI, Wallet)

3. Passenger selects "Razorpay"
```

### Step 6: Payment & Order Confirmation
```
1. Razorpay payment gateway opens
2. Passenger enters card/UPI details and pays ₹973
3. Payment verified successfully
4. System generates Order ID: TM-20240115-12001

5. Confirmation screen shows:
   - Order Number: TM-20240115-001
   - Restaurant: Hotel Paradise
   - Delivery Station: Ghaziabad
   - Estimated Delivery: 09:20 AM
   - Final Amount: ₹973
```

### Step 7: Real-Time Order Tracking
```
Timeline Events:

T+0 mins: "Order Placed" ✓
          Push Notification: "Your order is placed"

T+2 mins: "Order Accepted" ✓
          Restaurant accepted the order
          Push Notification: "Hotel Paradise accepted your order"

T+5 mins: "Preparing" ⏳
          Chef started preparing food
          Push Notification: "Your food is being prepared"

T+15 mins: "Ready" ✓
           Food is ready for delivery
           Delivery staff assigned: Raj Kumar (+91-9999888777)
           Push Notification: "Your food is ready! Delivery staff en route"

T+25 mins: "In Delivery" 🚚
           Delivery staff left restaurant
           Real-time location tracking (Map)
           Push Notification: "Your food is on the way"

T+40 mins: "Delivered" ✓
           At Ghaziabad station (09:15 arrival)
           Delivery staff called: "+919876543210"
           Seat: A1-45

           Passenger receives order
           Marks as "Received"
```

### Step 8: Post-Order
```
1. Rating & Review screen appears
   - Rate: 5/5
   - Review: "Amazing food and quick delivery!"
   - Submit

2. Receipt option:
   - Email receipt
   - Download PDF
   - Share with friends

3. Next order suggestion (promotional)
```

---

## 2️⃣ Restaurant Partner Journey

### Step 1: Login & Dashboard
```
1. Restaurant admin logs in with credentials
2. Dashboard shows:
   - Today's orders: 23
   - Pending orders: 3
   - Earnings today: ₹4,560
   - Rating: 4.6/5
```

### Step 2: Receive Order Notification
```
Alert: "🔔 New Order Received!"
Order ID: TM-20240115-001
Customer: John Doe (A1-45)
Station: Ghaziabad
Items:
  - Paneer Tikka x2
  - Butter Chicken x1
  - Mango Lassi x2
Total: ₹950
Prep Time: 15 mins
Delivery Time: 10:00 AM

Action Buttons: [Accept] [Reject]
```

### Step 3: Accept Order
```
1. Restaurant clicks "Accept"
2. System notifies passenger: "Order Accepted!"
3. Kitchen receives order slip
4. Status updated: "Accepted" ✓
```

### Step 4: Start Preparation
```
1. Chef starts cooking
2. Manager clicks "Preparing" button
3. Passenger receives notification
4. Timeline shows: Preparing ⏳
```

### Step 5: Mark as Ready
```
1. Chef completes all items
2. Manager checks quality
3. Clicks "Ready for Delivery"
4. System assigns delivery staff: Raj Kumar
5. Passenger notified: "Your food is ready!"
```

### Step 6: Delivery Handover
```
1. Delivery staff arrives at counter
2. Manager verifies order items
3. Hands over sealed containers
4. Delivery staff scans QR code
5. Status updates: "In Delivery" 🚚
6. GPS tracking enabled
```

### Step 7: Mark as Delivered
```
1. Delivery staff reaches A1-45
2. Passenger receives order
3. Clicks "Order Received" in app
4. Delivery staff marks "Delivered" in app
5. Status: Delivered ✓
6. Commission calculated & added to restaurant earnings
```

### Step 8: View Order History & Earnings
```
1. Dashboard → Orders History
2. Filter by date/status
3. View earnings breakdown:
   - Order Value: ₹950
   - Commission (20%): -₹190
   - Delivery Fee: ₹20 (platform takes ₹3)
   - Restaurant Net: ₹777

4. Daily/Weekly/Monthly earnings report
5. Payout schedule: Every Friday
```

---

## 3️⃣ Admin Journey

### Daily Operations

#### Morning (6:00 AM)
```
1. Check Dashboard for overnight orders
2. Flag any issues (cancellations, complaints)
3. Monitor train schedules for the day
4. Verify restaurant status
```

#### Operational Hours (6:00 AM - 11:00 PM)
```
1. Monitor real-time orders:
   - Total orders today
   - Completed vs pending
   - Issues/refunds

2. Check restaurant performance:
   - Order completion rate
   - Average rating
   - Customer complaints

3. Handle escalations:
   - Order cancellations
   - Refund requests
   - Passenger complaints
```

#### Evening (11:00 PM)
```
1. Daily analytics report
2. Commission calculations
3. Payout processing
4. Tomorrow's restaurant availability
```

### Specific Admin Tasks

#### 1. Manage Stations
```
Admin Panel → Stations

Actions:
- Add new station (Code, Name, Coordinates)
- Edit train arrival times manually
- Activate/Deactivate stations
- View restaurants per station
- Monitor train schedules

Example:
Station: Ghaziabad
Code: GZB
Trains: 12001 (09:15), 12003 (14:30), 12005 (18:45)
Active Restaurants: 8
```

#### 2. Manage Restaurants
```
Admin Panel → Restaurants

Actions:
- View restaurant applications
- Verify documents
- Approve/Reject registrations
- Monitor restaurant performance
- Handle complaints
- Suspend if needed

Example:
New Registration: "Hotel Paradise"
- Owner: Rajesh Kumar
- Location: Ghaziabad
- Documents: ✓ Verified
- Status: Approved

Performance Monitoring:
- Orders: 245/month
- Completion Rate: 98%
- Avg Rating: 4.6/5
- Earnings: ₹18,050/month
```

#### 3. Manage Menus
```
Admin Panel → Menus

Actions:
- Review new dishes
- Monitor pricing
- Flag unavailable items
- Manage special offers

Verification Checklist:
- ✓ Dish name
- ✓ Description
- ✓ Price
- ✓ Image quality
- ✓ Veg/Non-veg tag
```

#### 4. View All Orders
```
Admin Panel → Orders

Filters:
- Order Date
- Station
- Restaurant
- Status
- Payment Method

Actions:
- Search by order ID
- View order details
- Process refunds
- Handle disputes

Example Order:
Order ID: TM-20240115-001
Passenger: John Doe
Restaurant: Hotel Paradise
Amount: ₹973
Status: Delivered ✓
Commission: ₹190
Earnings: ₹20
```

#### 5. Analytics Dashboard
```
Admin Panel → Analytics

Metrics Displayed:
- Total Orders (Today/Week/Month)
- Revenue Chart
- Top Restaurants
- Busiest Stations
- Payment Method Distribution
- Cancellation Rate
- Average Order Value

Export Options:
- PDF Report
- CSV Data
- Email Scheduling
```

---

## 🔔 Notification Flow

### Push Notifications

**Order Lifecycle Notifications:**

| Event | To | Message |
|-------|-----|---------|
| Order Placed | Restaurant | "New Order: A1-45 (Ghaziabad)" |
| Order Accepted | Passenger | "Hotel Paradise accepted your order" |
| Preparing | Passenger | "Your food is being prepared" |
| Ready | Passenger | "Your food is ready! Delivery en route" |
| In Delivery | Passenger | "Your food is on the way" |
| Delivered | Restaurant | "Order completed - Raj Kumar" |
| Cancelled | Both | "Order TM-001 has been cancelled" |

**System Notifications:**

| Type | Message | Frequency |
|------|---------|-----------|
| Train Approaching | "Train 12001 approaching Ghaziabad (10 mins)" | Once per order |
| Payment Failed | "Payment failed. Please retry" | If needed |
| Rating Request | "Please rate your order" | 30 mins after delivery |
| Payout | "Payout of ₹4,560 credited" | Weekly |

---

## 🔄 Order State Machine

```
                    [Order Placed]
                          ↓
                  ┌───────┴───────┐
                  ↓               ↓
           [Accepted]       [Rejected]
             (Auto)         (Manual)
              ↓
         [Preparing]
              ↓
           [Ready]
              ↓
         [In Delivery]
              ↓
          [Delivered]
              ↓
        [Completed]


Alternative Paths:
- Any state → [Cancelled] (before delivery)
- Any state → [Refunded] (after cancellation)
```

---

## 📊 Time Windows

| Activity | Time | Details |
|----------|------|---------|
| Order placement deadline | 25 mins before station arrival | Passenger orders before train reaches station |
| Prep time | 15-20 mins | Restaurant prepares food |
| Delivery time | 10-15 mins | Staff delivers to coach & seat |
| Buffer time | 5 mins | Pickup, travel, handover |
| **Total window** | **55-65 minutes** | From order to delivery |

---

## 💳 Payment Flow

### Razorpay Integration
```
Passenger clicks "Pay Now"
            ↓
Opens Razorpay gateway
            ↓
Chooses payment method (Card/UPI/Wallet)
            ↓
Enters details
            ↓
Payment processed
            ↓
Webhook: payment.completed
            ↓
Order status: "Processing"
            ↓
Restaurant receives order
```

### COD (Cash on Delivery)
```
Passenger selects "Pay at Delivery"
            ↓
Order created with status "Pending Payment"
            ↓
Restaurant receives order (COD tagged)
            ↓
Delivery staff collects cash at coach
            ↓
Passenger confirms in app
            ↓
Status: "Paid"
```

---

## 🚨 Error Handling & Fallbacks

### Order Cancellation Scenarios

1. **Passenger Cancellation (Before Accepted)**
   - Full refund (100%)
   - Notification to restaurant

2. **Restaurant Rejection**
   - Full refund (100%)
   - Passenger suggested to order from another restaurant

3. **Late Delivery (After Train Left)**
   - 50% refund + restaurant credit
   - Flag to admin

4. **Payment Failed**
   - Retry option after 2 mins
   - Automatic order cancellation after 3 failed attempts

---

## ✅ Success Metrics

### Passenger Metrics
- Order-to-delivery time: <60 mins
- On-time delivery rate: >95%
- Payment success rate: >99%
- Customer rating: >4.5/5

### Restaurant Metrics
- Order acceptance rate: >90%
- Average prep time: <20 mins
- Delivery staff utilization: >85%
- Daily orders: Increasing trend

### Platform Metrics
- Daily active users: Target 100+
- Daily orders: Target 500+
- Commission earned: Target ₹10,000+
- Customer retention: >70%

