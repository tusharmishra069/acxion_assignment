# ACXIOM - System Design & Architecture

## 📐 System Architecture Overview

ACXIOM follows a modern, scalable three-tier architecture with a focus on separation of concerns, security, and performance.

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │  Event Plan. │  │  Vendor      │  │  Admin       │          │
│  │  Portal      │  │  Dashboard   │  │  Dashboard   │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│         │                 │                 │                    │
└─────────┼─────────────────┼─────────────────┼──────────────────┘
          │                 │                 │
┌─────────┼─────────────────┼─────────────────┼──────────────────┐
│         └─────────────────┼─────────────────┘                  │
│                           │                                     │
│                    ┌──────────────┐                            │
│                    │  Middleware  │                            │
│                    │  & Auth      │                            │
│                    └──────────────┘                            │
│                           │                                     │
│                APPLICATION LAYER (Next.js)                     │
│  ┌────────────────────────────────────────────────┐            │
│  │ Server Actions & API Routes                    │            │
│  │ ├─ Auth Actions (login, signup, signout)       │            │
│  │ ├─ User Operations                             │            │
│  │ ├─ Vendor Management                           │            │
│  │ ├─ Order Management                            │            │
│  │ ├─ Cart & Checkout                             │            │
│  │ └─ Admin Operations                            │            │
│  └────────────────────────────────────────────────┘            │
│                           │                                     │
└───────────────────────────┼─────────────────────────────────────┘
                            │
┌───────────────────────────┼─────────────────────────────────────┐
│                           │                                     │
│              BACKEND LAYER (Supabase)                          │
│  ┌────────────────────────────────────────────────┐            │
│  │ Authentication Service                         │            │
│  │ ├─ User Registration & Login                   │            │
│  │ ├─ Session Management                          │            │
│  │ ├─ Role-Based Access Control                   │            │
│  └────────────────────────────────────────────────┘            │
│                                                                  │
│  ┌────────────────────────────────────────────────┐            │
│  │ PostgreSQL Database                            │            │
│  │ ├─ User Accounts                               │            │
│  │ ├─ Vendor Profiles                             │            │
│  │ ├─ Products/Services                           │            │
│  │ ├─ Orders & Cart Items                         │            │
│  │ ├─ Transactions                                │            │
│  │ └─ Guest Requests                              │            │
│  └────────────────────────────────────────────────┘            │
│                                                                  │
│  ┌────────────────────────────────────────────────┐            │
│  │ Real-time Subscriptions & APIs                 │            │
│  └────────────────────────────────────────────────┘            │
└───────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication & Authorization Flow

### User Registration Flow
```
┌──────────────┐
│ User SignUp  │
└──────┬───────┘
       │
       ▼
┌──────────────────────────────────┐
│ Form Submission (AuthForm.tsx)    │
│ - Email                          │
│ - Password                       │
│ - Full Name                      │
│ - Role Selection                 │
└──────────────┬───────────────────┘
               │
               ▼
┌──────────────────────────────────┐
│ Client-side Validation (Zod)     │
└──────────────┬───────────────────┘
               │
               ▼
┌──────────────────────────────────┐
│ Server Action: signup()          │
│ (app/actions/auth.ts)            │
└──────────────┬───────────────────┘
               │
               ▼
┌──────────────────────────────────┐
│ Supabase Auth Service            │
│ - Hash Password                  │
│ - Create Auth Entry              │
└──────────────┬───────────────────┘
               │
               ▼
┌──────────────────────────────────┐
│ Create Database Records          │
│ - users table                    │
│ - profile data                   │
│ - role assignment                │
└──────────────┬───────────────────┘
               │
               ▼
┌──────────────────────────────────┐
│ Generate JWT & Session           │
└──────────────┬───────────────────┘
               │
               ▼
┌──────────────────────────────────┐
│ Set Secure Cookie                │
└──────────────┬───────────────────┘
               │
               ▼
┌──────────────────────────────────┐
│ Redirect to Role Dashboard       │
└──────────────────────────────────┘
```

### Login Flow
```
┌──────────────┐
│ User Login   │
└──────┬───────┘
       │
       ▼
┌──────────────────────────────────┐
│ Form Submission                  │
│ - Email                          │
│ - Password                       │
│ - Role Selection                 │
└──────────────┬───────────────────┘
               │
               ▼
┌──────────────────────────────────┐
│ Server Action: login()           │
│ (app/actions/auth.ts)            │
└──────────────┬───────────────────┘
               │
               ▼
┌──────────────────────────────────┐
│ Supabase Auth Verification       │
│ - Email lookup                   │
│ - Password hash comparison       │
│ - Role validation                │
└──────────────┬───────────────────┘
               │
        ┌──────┴────────┐
        │               │
     Success         Failure
        │               │
        ▼               ▼
    JWT Gen.       Error Message
        │               │
        ▼               ▼
   Set Cookie      Return to Login
        │
        ▼
   Redirect to
   Dashboard
```

### Protected Routes (Middleware)
```
Request
  │
  ▼
┌──────────────────────────────────┐
│ Middleware Check                 │
│ (lib/supabase/middleware.ts)     │
└──────────────┬───────────────────┘
               │
        ┌──────┴────────────┐
        │                   │
   Has Session?         No Session?
        │                   │
     Valid                Expired/Invalid
        │                   │
        ▼                   ▼
   Get User Info      Check for Refresh
        │              Token
        ▼                   │
   Verify Role        ┌──────┴────────┐
        │             │               │
        ▼          Valid          Invalid
   Continue      ▼                   │
   Request  Refresh                Redirect
        │    Session              to Login
        ▼         │
   Next Handler    ▼
              Update
              Cookie
                │
                ▼
           Continue
           Request
```

---

## 📊 Data Models & Database Schema

### Core Entities

#### 1. Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  password_hash VARCHAR NOT NULL,
  full_name VARCHAR,
  role ENUM ('user', 'vendor', 'admin'),
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  is_active BOOLEAN DEFAULT TRUE
);
```

#### 2. Vendors Table
```sql
CREATE TABLE vendors (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  business_name VARCHAR NOT NULL,
  category ENUM ('catering', 'florist', 'decoration', 'lighting'),
  description TEXT,
  phone VARCHAR,
  address TEXT,
  city VARCHAR,
  state VARCHAR,
  pincode VARCHAR,
  rating DECIMAL(3, 2),
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 3. Products Table
```sql
CREATE TABLE products (
  id UUID PRIMARY KEY,
  vendor_id UUID REFERENCES vendors(id),
  name VARCHAR NOT NULL,
  description TEXT,
  category VARCHAR,
  price DECIMAL(10, 2) NOT NULL,
  currency VARCHAR DEFAULT 'USD',
  image_url TEXT,
  in_stock BOOLEAN DEFAULT TRUE,
  quantity_available INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 4. Orders Table
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  order_number VARCHAR UNIQUE,
  total_amount DECIMAL(10, 2),
  currency VARCHAR DEFAULT 'USD',
  status ENUM ('pending', 'confirmed', 'processing', 'completed', 'cancelled'),
  payment_status ENUM ('unpaid', 'paid', 'failed'),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP
);
```

#### 5. Order Items Table
```sql
CREATE TABLE order_items (
  id UUID PRIMARY KEY,
  order_id UUID REFERENCES orders(id),
  product_id UUID REFERENCES products(id),
  vendor_id UUID REFERENCES vendors(id),
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10, 2),
  total_price DECIMAL(10, 2),
  status ENUM ('pending', 'confirmed', 'delivered'),
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 6. Cart Table
```sql
CREATE TABLE cart (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  product_id UUID REFERENCES products(id),
  vendor_id UUID REFERENCES vendors(id),
  quantity INTEGER NOT NULL DEFAULT 1,
  added_at TIMESTAMP DEFAULT NOW()
);
```

#### 7. Requests Table
```sql
CREATE TABLE requests (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  order_id UUID REFERENCES orders(id),
  request_type VARCHAR,
  description TEXT,
  priority ENUM ('low', 'medium', 'high'),
  status ENUM ('open', 'in_progress', 'resolved'),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### ER Diagram
```
┌─────────────────┐
│     Users       │
├─────────────────┤
│ id (PK)         │
│ email           │
│ password_hash   │
│ full_name       │
│ role            │
│ is_active       │
└────────┬────────┘
         │
    ┌────┴────────────────────┬──────────────────┐
    │                         │                  │
    ▼                         ▼                  ▼
┌─────────────┐      ┌──────────────┐    ┌────────────────┐
│  Vendors    │      │   Orders     │    │  Cart Items    │
├─────────────┤      ├──────────────┤    ├────────────────┤
│ id (PK)     │      │ id (PK)      │    │ id (PK)        │
│ user_id(FK) │      │ user_id(FK)  │    │ user_id(FK)    │
│ business    │      │ total_amount │    │ product_id(FK) │
│ category    │      │ status       │    │ quantity       │
│ verified    │      │ created_at   │    └────────────────┘
└────┬────────┘      └──────┬───────┘
     │                      │
     │                      ▼
     │            ┌──────────────────┐
     │            │  Order Items     │
     │            ├──────────────────┤
     │            │ id (PK)          │
     │            │ order_id(FK)     │
     │            │ product_id(FK)   │
     │            │ vendor_id(FK)    │
     │            │ quantity         │
     │            │ status           │
     │            └─────────┬────────┘
     │                      │
     ▼                      ▼
┌──────────────┐    ┌─────────────────┐
│  Products    │    │   Requests      │
├──────────────┤    ├─────────────────┤
│ id (PK)      │    │ id (PK)         │
│ vendor_id(FK)│    │ user_id(FK)     │
│ name         │    │ order_id(FK)    │
│ price        │    │ description     │
│ quantity     │    │ status          │
└──────────────┘    └─────────────────┘
```

---

## 🔄 Core Workflows & Flows

### 1. Event Planning Workflow
```
START
  │
  ▼
┌────────────────────────────────┐
│ Browse Vendors by Category     │
│ - View vendor profiles         │
│ - Check ratings & reviews      │
│ - Compare pricing              │
└────────────┬───────────────────┘
             │
             ▼
┌────────────────────────────────┐
│ Select Services                │
│ - Add items to cart            │
│ - Customize options            │
│ - Set quantities               │
└────────────┬───────────────────┘
             │
             ▼
┌────────────────────────────────┐
│ Review Cart                    │
│ - Check total price            │
│ - Edit quantities              │
│ - Add special requests         │
└────────────┬───────────────────┘
             │
             ▼
┌────────────────────────────────┐
│ Checkout                       │
│ - Billing details              │
│ - Event date/time              │
│ - Delivery address             │
│ - Payment method               │
└────────────┬───────────────────┘
             │
             ▼
┌────────────────────────────────┐
│ Process Payment                │
│ - Payment gateway              │
│ - Transaction verification     │
└────────────┬───────────────────┘
             │
      ┌──────┴────────┐
      │               │
    Success         Failure
      │               │
      ▼               ▼
   Create          Retry
   Order           Payment
      │               │
      ▼               ▼
┌──────────────────────────┐
│ Order Confirmation       │
│ - Order ID generated     │
│ - Notification sent      │
│ - Invoice emailed        │
│ - Vendors notified       │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│ Track Order              │
│ - View vendor status     │
│ - Get updates            │
│ - Estimated delivery     │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│ Order Delivered          │
│ - Mark as complete       │
│ - Request feedback       │
│ - Rate vendor            │
└────────────┬─────────────┘
             │
             ▼
         END
```

### 2. Vendor Order Fulfillment Workflow
```
START
  │
  ▼
┌────────────────────────────┐
│ New Order Received         │
│ - Real-time notification   │
│ - Order details shown      │
└────────────┬───────────────┘
             │
             ▼
┌────────────────────────────┐
│ Review Order               │
│ - Check requirements       │
│ - Verify availability      │
│ - Confirm timeline         │
└────────────┬───────────────┘
             │
      ┌──────┴────────┐
      │               │
    Accept         Reject
      │               │
      ▼               ▼
   Confirm        Send
   Order          Rejection
      │               │
      ▼               ▼
 ┌────────────┐  ┌──────────────┐
 │ Process    │  │ Notify User  │
 │ Order      │  │ (Auto refund)│
 └────┬───────┘  └──────────────┘
      │
      ▼
┌────────────────────────────┐
│ Prepare Service/Product    │
│ - Source materials         │
│ - Set up delivery          │
│ - Quality check            │
└────────────┬───────────────┘
             │
             ▼
┌────────────────────────────┐
│ Update Order Status        │
│ - "Processing"             │
│ - Notify customer          │
└────────────┬───────────────┘
             │
             ▼
┌────────────────────────────┐
│ Deliver/Execute Service    │
│ - Deliver to event         │
│ - Set up services          │
│ - Get signature (if needed)│
└────────────┬───────────────┘
             │
             ▼
┌────────────────────────────┐
│ Complete Order             │
│ - Mark as delivered        │
│ - Request feedback         │
│ - Update inventory         │
└────────────┬───────────────┘
             │
             ▼
         END
```

---

## 🌐 API Structure

### Server Actions Organization

```
/app/actions/
├── auth.ts
│   ├── login(formData)
│   ├── signup(formData)
│   └── signout()
│
├── user.ts
│   ├── getUserProfile(userId)
│   ├── updateUserProfile(userId, data)
│   └── getOrderHistory(userId)
│
├── vendor.ts
│   ├── getVendors(category?)
│   ├── getVendorProducts(vendorId)
│   ├── updateVendorProfile(vendorId, data)
│   ├── addProduct(vendorId, productData)
│   ├── updateOrderStatus(orderId, status)
│   └── getVendorOrders(vendorId)
│
├── order.ts
│   ├── getOrder(orderId)
│   ├── getAllOrders(userId)
│   ├── updateOrderStatus(orderId, status)
│   └── cancelOrder(orderId)
│
├── checkout.ts
│   ├── processCheckout(cartItems, userDetails)
│   ├── processPayment(amount, paymentDetails)
│   └── createOrder(items, userDetails)
│
├── request.ts
│   ├── createRequest(orderData)
│   ├── getRequests(userId)
│   ├── updateRequestStatus(requestId, status)
│   └── deleteRequest(requestId)
│
└── admin.ts
    ├── getUsers(filter?)
    ├── getVendors(filter?)
    ├── approveVendor(vendorId)
    ├── rejectVendor(vendorId)
    ├── getPlatformStats()
    └── getAnalytics(dateRange)
```

---

## 🔌 Supabase Integration

### Real-time Subscriptions
```typescript
// Order Status Updates
supabase
  .channel('orders')
  .on('postgres_changes', 
    { event: 'UPDATE', schema: 'public', table: 'orders' },
    (payload) => {
      // Handle order status change
      updateOrderStatus(payload.new);
    }
  )
  .subscribe();

// New Orders for Vendors
supabase
  .channel('vendor_orders')
  .on('postgres_changes',
    { event: 'INSERT', schema: 'public', table: 'order_items' },
    (payload) => {
      // Notify vendor of new order
      notifyVendor(payload.new);
    }
  )
  .subscribe();
```

### Authentication Services
```typescript
// Client-side
const { data: { user } } = await supabase.auth.getUser();

// Server-side (with SSR)
const supabase = createServerClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  {
    cookies: {
      getAll() { return cookieStore.getAll(); },
      setAll(cookiesToSet) { /* ... */ }
    }
  }
);
```

---

## 🎯 Request-Response Cycle

### Example: Creating an Order

```
Client Side (Frontend)
┌──────────────────────────────────┐
│ 1. User clicks "Place Order"     │
│ 2. Collect data from form        │
│ 3. Validate using Zod            │
│ 4. Call Server Action            │
└──────────────┬───────────────────┘
               │
               ▼
Server Side (Next.js)
┌──────────────────────────────────┐
│ checkout() Server Action         │
│ 1. Verify authentication         │
│ 2. Validate input                │
│ 3. Get user from session         │
│ 4. Fetch cart items              │
│ 5. Calculate total price         │
└──────────────┬───────────────────┘
               │
               ▼
Supabase Backend
┌──────────────────────────────────┐
│ 1. Verify user permissions       │
│ 2. Create order in DB            │
│ 3. Create order_items            │
│ 4. Clear user's cart             │
│ 5. Update vendor inventory       │
│ 6. Trigger notifications         │
└──────────────┬───────────────────┘
               │
               ▼
Server Response
┌──────────────────────────────────┐
│ Return order confirmation        │
│ - Order ID                       │
│ - Order details                  │
│ - Confirmation token             │
└──────────────┬───────────────────┘
               │
               ▼
Client Side Update
┌──────────────────────────────────┐
│ 1. Display success message       │
│ 2. Redirect to confirmation page │
│ 3. Send confirmation email       │
│ 4. Clear cart state              │
└──────────────────────────────────┘
```

---

## 🔒 Security Implementation

### Password Security
- **Hashing**: Supabase uses bcrypt for password hashing
- **Salting**: Automatic salt generation
- **Storage**: Never stored in plaintext

### Session Management
```
User Login
    ↓
Supabase generates JWT
    ↓
JWT stored in secure HTTP-only cookie
    ↓
Cookie sent with every request
    ↓
Middleware verifies JWT
    ↓
Session refreshed before expiry
```

### Input Validation
```typescript
// Zod validation on client & server
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['user', 'vendor', 'admin'])
});

// Validate on server before processing
const validated = loginSchema.parse(input);
```

### CSRF Protection
- Next.js handles CSRF automatically
- Server actions require POST method
- Tokens validated per request

---

## 📈 Performance Considerations

### Optimization Strategies

1. **Database Queries**
   - Index frequently queried columns
   - Use pagination for large datasets
   - Implement query caching

2. **Frontend**
   - Code splitting with dynamic imports
   - Image optimization
   - CSS minification with Tailwind

3. **Caching Strategy**
   ```
   Static: Landing page, public vendor listings
   ISR (60s): Product catalogs, category pages
   Dynamic: User dashboards, orders, cart
   Revalidation: Triggered on data updates
   ```

4. **API Optimization**
   - Batch requests when possible
   - Compress responses
   - Rate limiting on sensitive endpoints

---

## 🚀 Deployment Architecture

### Deployment Pipeline
```
Local Development
    ↓
Git Push to Repository
    ↓
GitHub/GitLab Triggers
    ↓
Vercel Deployment
    ↓
Environment Variables Configured
    ↓
Build & Compilation
    ↓
Tests Run (if configured)
    ↓
Deployment to Edge Network
    ↓
DNS Points to Live Version
    ↓
Live Production
```

### Environment Management
```
Development (.env.local)
├── NEXT_PUBLIC_SUPABASE_URL=dev-url
├── NEXT_PUBLIC_SUPABASE_ANON_KEY=dev-key
└── NODE_ENV=development

Staging (.env.staging)
├── NEXT_PUBLIC_SUPABASE_URL=staging-url
├── NEXT_PUBLIC_SUPABASE_ANON_KEY=staging-key
└── NODE_ENV=staging

Production (.env.production)
├── NEXT_PUBLIC_SUPABASE_URL=prod-url
├── NEXT_PUBLIC_SUPABASE_ANON_KEY=prod-key
└── NODE_ENV=production
```

---

## 📊 Scalability Strategy

### Horizontal Scaling
- Stateless application design
- Session stored in Supabase
- Load balancing via Vercel edge network

### Database Scaling
- Connection pooling with Supabase
- Read replicas for analytics queries
- Partitioning for large tables (orders, order_items)

### Caching Layer
- Redis for session caching (future)
- CDN for static assets
- Browser caching strategies

---

## 🔍 Monitoring & Analytics

### Key Metrics
```
Application:
├── Page Load Time
├── API Response Time
├── Error Rate
├── Server CPU/Memory
└── Database Query Time

Business:
├── Active Users
├── Orders Completed
├── Vendor Count
├── Revenue
└── User Retention
```

### Logging Strategy
```
Log Levels:
├── ERROR: Critical failures
├── WARN: Warnings & deprecations
├── INFO: Important events
└── DEBUG: Development info

Log Destinations:
├── Console (development)
├── Sentry (error tracking)
├── CloudWatch/Datadog (production)
└── Database (audit trail)
```

---

## 🛣️ Future Architecture Enhancements

1. **Microservices** (if needed)
   - Auth microservice
   - Order processing service
   - Payment service
   - Notification service

2. **Event-Driven Architecture**
   - Message queue (RabbitMQ/Kafka)
   - Event listeners for order updates
   - Async processing for emails

3. **Search Infrastructure**
   - Elasticsearch for product search
   - Advanced filtering capabilities

4. **Mobile Application**
   - React Native for iOS/Android
   - Shared API with web

---

**Architecture Version**: 1.0  
**Last Updated**: April 2026  
**Maintainers**: ACXIOM Development Team
