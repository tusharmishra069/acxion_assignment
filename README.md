# ACXIOM - Event Management System

## 📋 Project Overview

**ACXIOM** is a comprehensive, enterprise-grade Event Management System designed to streamline the coordination between event planners and service vendors. It provides a unified platform for managing event planning, vendor discovery, inventory management, and order tracking.

### 🎯 Purpose

ACXIOM bridges the gap between event planners seeking quality services and vendors offering catering, floral arrangements, decorations, and lighting solutions. The platform automates workflows, provides real-time analytics, and ensures seamless communication between all stakeholders.

---

## ✨ Key Features

### 👥 **For Event Planners (Users)**
- 🔍 **Vendor Discovery**: Browse and search vendors by category
- 🛒 **Shopping Cart**: Add services to cart and manage items
- 📦 **Order Management**: Track orders and view order history
- 👥 **Guest Management**: Maintain guest lists and special requests
- 📊 **Dashboard**: Real-time overview of upcoming events
- 🔔 **Notifications**: Get updates on vendor confirmations and order status

### 🏪 **For Service Vendors**
- 📋 **Inventory Management**: Manage products and service offerings
- 💼 **Order Dashboard**: View and manage incoming orders
- 📈 **Sales Analytics**: Track sales performance and trends
- 🔄 **Status Updates**: Update order status in real-time
- 📊 **Transaction History**: Complete records of all transactions

### 👨‍💼 **For Administrators**
- 👥 **User Management**: Manage event planner accounts
- 🏢 **Vendor Management**: Oversee vendor registrations and approvals
- 📊 **Platform Analytics**: Monitor platform-wide metrics
- 🔐 **Security & Compliance**: Manage user roles and permissions
- 📈 **Reports**: Generate detailed platform usage reports

---

## 🏗️ Technology Stack

### **Frontend**
- **Framework**: Next.js 16.2.4
- **UI Library**: React 19.2.4
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 + PostCSS
- **UI Components**: shadcn/ui with Base UI React
- **Icons**: Lucide React 1.8.0
- **Form Handling**: React Hook Form 7.73.1
- **Validation**: Zod 4.3.6
- **Design System**: Class Variance Authority

### **Backend**
- **Database**: Supabase PostgreSQL
- **Authentication**: Supabase Auth with SSR
- **API**: Next.js Server Actions
- **Real-time**: Supabase Real-time Subscriptions

### **Infrastructure**
- **Deployment**: Vercel (recommended)
- **Package Manager**: npm
- **Build Tool**: Next.js

---

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Environment Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/acxiom.git
cd acxiom
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
Create a `.env.local` file in the root directory:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Environment
NODE_ENV=development
```

4. **Run development server**
```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Production Build
```bash
npm run build
npm start
```

---

## 📂 Project Structure

```
acxiom/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Landing page
│   │   ├── layout.tsx               # Root layout
│   │   ├── globals.css              # Global styles
│   │   ├── login/
│   │   │   └── page.tsx             # Unified login page
│   │   ├── signup/
│   │   │   └── page.tsx             # Unified signup page
│   │   ├── user/
│   │   │   └── (portal)/
│   │   │       ├── layout.tsx       # User portal layout
│   │   │       ├── page.tsx         # User dashboard
│   │   │       ├── vendors/
│   │   │       ├── cart/
│   │   │       ├── checkout/
│   │   │       ├── orders/
│   │   │       ├── products/
│   │   │       ├── request/
│   │   │       └── success/
│   │   ├── vendor/
│   │   │   ├── login/
│   │   │   ├── signup/
│   │   │   └── (dashboard)/
│   │   │       ├── layout.tsx
│   │   │       ├── page.tsx
│   │   │       ├── items/
│   │   │       ├── product-status/
│   │   │       └── update/
│   │   ├── admin/
│   │   │   ├── login/
│   │   │   └── (dashboard)/
│   │   │       ├── layout.tsx
│   │   │       ├── page.tsx
│   │   │       ├── users/
│   │   │       └── vendors/
│   │   └── actions/
│   │       ├── auth.ts              # Authentication
│   │       ├── admin.ts             # Admin operations
│   │       ├── checkout.ts          # Checkout logic
│   │       ├── order.ts             # Order management
│   │       ├── request.ts           # Guest requests
│   │       ├── user.ts              # User operations
│   │       └── vendor.ts            # Vendor operations
│   ├── components/
│   │   ├── auth/
│   │   │   └── AuthForm.tsx         # Unified auth form
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       └── select.tsx
│   ├── lib/
│   │   ├── utils.ts
│   │   └── supabase/
│   │       ├── client.ts            # Supabase client
│   │       ├── server.ts            # Supabase server
│   │       └── middleware.ts        # Auth middleware
│   └── proxy.ts
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── .env.example
```

---

## 🚀 Getting Started Guides

### For Event Planners
1. Visit landing page and click "Get Started"
2. Select "User (Event Planner)" from role dropdown
3. Sign up with email and password
4. Create an account
5. Browse vendors by category
6. Add services to cart
7. Proceed to checkout
8. Track your orders in the dashboard

### For Vendors
1. Go to login page
2. Select "Vendor (Service Provider)" role
3. Register with business details and category
4. Verify account
5. Add your services and inventory
6. Manage incoming orders
7. Update order status
8. View sales analytics

### For Administrators
1. Access admin login
2. Select "Administrator" role
3. Log in with credentials
4. Manage user accounts
5. Approve/reject vendors
6. Monitor platform metrics
7. Generate reports

---

## 🎨 Design & User Interface

### Theme
- **Color Scheme**: Dark mode with black background and white text
- **Accent Colors**: White buttons and subtle borders
- **Typography**: Clean, professional sans-serif fonts
- **Components**: Modern glassmorphism with backdrop blur effects
- **Responsiveness**: Fully responsive design (mobile, tablet, desktop)

### Key UI Features
- ✨ Smooth transitions and hover effects
- 🌙 Dark mode throughout
- 📱 Mobile-first design approach
- ♿ Accessible components (ARIA labels, keyboard navigation)
- 🔍 Clear visual hierarchy

---

## 🔐 Authentication & Security

### Authentication Flow
- **SSR Integration**: Supabase SSR with Next.js middleware
- **Session Management**: Cookie-based secure sessions
- **Role-Based Access**: Three distinct user roles (User, Vendor, Admin)
- **Protected Routes**: Middleware-based route protection

### Security Features
- Password hashing and encryption
- Secure cookie handling
- CSRF protection
- Input validation with Zod
- Environment variable protection

---

## 📊 Database Schema (Supabase)

### Core Tables
- **users**: User accounts and profiles
- **vendors**: Vendor information and details
- **categories**: Service categories (Catering, Florist, etc.)
- **products**: Vendor services/products
- **orders**: Customer orders
- **cart**: Shopping cart items
- **requests**: Guest requests and special notes

### Relationships
- Users → Orders (one-to-many)
- Vendors → Products (one-to-many)
- Products → Orders (many-to-many)
- Orders → Requests (one-to-many)

---

## 🔄 Key Workflows

### Order Processing
1. User browses vendors by category
2. Selects services and adds to cart
3. Proceeds to checkout
4. Places order
5. Vendor receives notification
6. Vendor confirms and updates status
7. User receives order confirmation
8. Completion and feedback

### Vendor Onboarding
1. Vendor registration
2. Category selection
3. Account verification
4. Profile setup
5. Product/service listing
6. Account activation
7. Dashboard access

---

## 🛠️ API Endpoints (Server Actions)

### Authentication (`/app/actions/auth.ts`)
- `login(formData)`: User login
- `signup(formData)`: User registration
- `signout()`: User logout

### User Operations (`/app/actions/user.ts`)
- Profile management
- Preference updates

### Orders (`/app/actions/order.ts`)
- Order creation
- Order tracking
- Order history

### Checkout (`/app/actions/checkout.ts`)
- Payment processing
- Order confirmation

### Vendor (`/app/actions/vendor.ts`)
- Product management
- Inventory updates
- Order fulfillment

### Admin (`/app/actions/admin.ts`)
- User management
- Vendor approval
- Platform analytics

---

## 📈 Performance Optimizations

- Image optimization with Next.js Image
- Code splitting and lazy loading
- CSS-in-JS with Tailwind for minimal bundles
- Server-side rendering for SEO
- Static generation where applicable
- Caching strategies implemented

---

## 🐛 Troubleshooting

### Common Issues

**Issue**: Database connection errors
- **Solution**: Verify Supabase credentials in `.env.local`

**Issue**: Authentication failures
- **Solution**: Check middleware configuration and session cookies

**Issue**: Styling issues
- **Solution**: Clear `.next` folder and rebuild: `rm -rf .next && npm run dev`

**Issue**: TypeScript errors
- **Solution**: Run `npm run build` to identify issues

---

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 📞 Support & Contact

For issues, questions, or suggestions:
- **Email**: support@acxiom.com
- **Issues**: GitHub Issues
- **Documentation**: [Full Documentation](https://docs.acxiom.com)

---

## 🎯 Future Roadmap

- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Video call consultations
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Advanced search and filtering
- [ ] Review and rating system
- [ ] Automated email notifications
- [ ] Calendar integration
- [ ] API for third-party integrations

---

## ✅ Version History

### v0.1.0 (Current)
- Initial release
- Core features implemented
- Dark mode UI
- Three-role authentication system
- Real-time analytics

---

**Made with ❤️ by the ACXIOM Team**
