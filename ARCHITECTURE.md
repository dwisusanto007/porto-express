# System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                         │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              React Frontend (Port 3000)               │  │
│  │                                                        │  │
│  │  • React Router (Navigation)                          │  │
│  │  • Context API (State Management)                     │  │
│  │  • Axios (HTTP Client)                                │  │
│  │  • TypeScript                                         │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/HTTPS
                            │ REST API Calls
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                        API LAYER                             │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Express.js Backend (Port 5000)              │  │
│  │                                                        │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │            Middleware Stack                      │ │  │
│  │  │  • CORS                                          │ │  │
│  │  │  • Helmet (Security)                             │ │  │
│  │  │  • Morgan (Logging)                              │ │  │
│  │  │  • JWT Authentication                            │ │  │
│  │  │  • Error Handler                                 │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  │                                                        │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │              Routes                              │ │  │
│  │  │  • /api/auth (Authentication)                    │ │  │
│  │  │  • /api/products (Products CRUD)                 │ │  │
│  │  │  • /api-docs (Swagger)                           │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  │                                                        │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │            Controllers                           │ │  │
│  │  │  • authController                                │ │  │
│  │  │  • productController                             │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ Mongoose ODM
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      DATABASE LAYER                          │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            MongoDB (Port 27017)                       │  │
│  │                                                        │  │
│  │  Collections:                                         │  │
│  │  • users                                              │  │
│  │  • products                                           │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Request Flow

### Authentication Flow

```
User Registration/Login
        │
        ▼
┌───────────────────┐
│  Frontend Form    │
│  (React)          │
└───────────────────┘
        │
        │ POST /api/auth/register or /login
        ▼
┌───────────────────┐
│  Auth Routes      │
│  (Express)        │
└───────────────────┘
        │
        ▼
┌───────────────────┐
│  Auth Controller  │
│  • Validate input │
│  • Hash password  │
│  • Create user    │
└───────────────────┘
        │
        ▼
┌───────────────────┐
│  MongoDB          │
│  Save user        │
└───────────────────┘
        │
        ▼
┌───────────────────┐
│  Generate JWT     │
│  Token            │
└───────────────────┘
        │
        ▼
┌───────────────────┐
│  Return to        │
│  Frontend         │
│  • User data      │
│  • JWT token      │
└───────────────────┘
        │
        ▼
┌───────────────────┐
│  Store in         │
│  localStorage     │
└───────────────────┘
```

### Protected API Request Flow

```
User Action (Create/Update/Delete Product)
        │
        ▼
┌───────────────────┐
│  Frontend         │
│  Add JWT token    │
│  to header        │
└───────────────────┘
        │
        │ Authorization: Bearer <token>
        ▼
┌───────────────────┐
│  Auth Middleware  │
│  • Extract token  │
│  • Verify token   │
│  • Get user       │
└───────────────────┘
        │
        ├─── Invalid ──→ 401 Unauthorized
        │
        ▼ Valid
┌───────────────────┐
│  Product Routes   │
└───────────────────┘
        │
        ▼
┌───────────────────┐
│  Product          │
│  Controller       │
│  • Process req    │
│  • Validate data  │
└───────────────────┘
        │
        ▼
┌───────────────────┐
│  MongoDB          │
│  CRUD operation   │
└───────────────────┘
        │
        ▼
┌───────────────────┐
│  Return response  │
│  to Frontend      │
└───────────────────┘
```

## Component Architecture

### Frontend Components

```
App.tsx
  │
  ├── AuthProvider (Context)
  │     └── Manages authentication state
  │
  ├── Router
  │     │
  │     ├── Navbar
  │     │     └── Login/Logout buttons
  │     │
  │     ├── Login Page
  │     │     └── Login form
  │     │
  │     ├── Register Page
  │     │     └── Registration form
  │     │
  │     └── Products Page (Protected)
  │           │
  │           ├── ProductForm
  │           │     └── Create/Edit form
  │           │
  │           └── ProductList
  │                 └── Product cards
```

### Backend Structure

```
server.ts
  │
  ├── Middleware
  │     ├── helmet (Security)
  │     ├── cors (CORS)
  │     ├── express.json (Body parser)
  │     └── morgan (Logging)
  │
  ├── Routes
  │     ├── /api/auth
  │     │     ├── POST /register
  │     │     ├── POST /login
  │     │     └── GET /me (protected)
  │     │
  │     └── /api/products
  │           ├── GET /
  │           ├── GET /:id
  │           ├── POST / (protected)
  │           ├── PUT /:id (protected)
  │           └── DELETE /:id (protected)
  │
  ├── Controllers
  │     ├── authController
  │     └── productController
  │
  ├── Models
  │     ├── User
  │     └── Product
  │
  └── Error Handler
```

## Docker Architecture

```
┌─────────────────────────────────────────────────────────┐
│              Docker Compose Network                      │
│                                                          │
│  ┌────────────────┐  ┌────────────────┐  ┌──────────┐ │
│  │   Frontend     │  │    Backend     │  │ MongoDB  │ │
│  │   Container    │  │   Container    │  │Container │ │
│  │                │  │                │  │          │ │
│  │  React App     │  │  Express API   │  │ Database │ │
│  │  + Nginx       │  │  + Node.js     │  │          │ │
│  │                │  │                │  │          │ │
│  │  Port: 3000    │  │  Port: 5000    │  │Port:27017│ │
│  └────────────────┘  └────────────────┘  └──────────┘ │
│         │                    │                  │      │
│         └────────────────────┴──────────────────┘      │
│                    Bridge Network                      │
└─────────────────────────────────────────────────────────┘
```

## Data Models

### User Model

```
User
├── _id: ObjectId (auto)
├── name: String (required)
├── email: String (required, unique)
├── password: String (required, hashed)
└── createdAt: Date (auto)
```

### Product Model

```
Product
├── _id: ObjectId (auto)
├── name: String (required)
├── description: String
├── price: Number (required)
├── stock: Number (default: 0)
├── category: String
├── imageUrl: String
├── createdBy: ObjectId → User (required)
├── createdAt: Date (auto)
└── updatedAt: Date (auto)
```

## Security Layers

```
┌─────────────────────────────────────────┐
│         Security Layers                  │
├─────────────────────────────────────────┤
│  1. HTTPS (Production)                  │
├─────────────────────────────────────────┤
│  2. CORS Policy                         │
├─────────────────────────────────────────┤
│  3. Helmet Security Headers             │
├─────────────────────────────────────────┤
│  4. JWT Token Verification              │
├─────────────────────────────────────────┤
│  5. Input Validation                    │
├─────────────────────────────────────────┤
│  6. Password Hashing (bcrypt)           │
├─────────────────────────────────────────┤
│  7. MongoDB Injection Prevention        │
└─────────────────────────────────────────┘
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Production Setup                      │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │              Load Balancer / CDN                    │ │
│  └────────────────────────────────────────────────────┘ │
│                          │                              │
│         ┌────────────────┴────────────────┐            │
│         │                                  │            │
│  ┌──────▼──────┐                  ┌───────▼────────┐  │
│  │  Frontend   │                  │   Backend API   │  │
│  │  (Vercel/   │                  │   (Heroku/AWS)  │  │
│  │  Netlify)   │                  │                 │  │
│  └─────────────┘                  └────────┬────────┘  │
│                                             │           │
│                                    ┌────────▼────────┐ │
│                                    │  MongoDB Atlas  │ │
│                                    │  (Cloud DB)     │ │
│                                    └─────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## CI/CD Pipeline

```
Developer Push
      │
      ▼
┌─────────────┐
│   GitHub    │
│ Repository  │
└─────────────┘
      │
      │ Trigger
      ▼
┌─────────────────────────────────────┐
│      GitHub Actions Workflow         │
│                                      │
│  ┌────────────────────────────────┐ │
│  │  1. Checkout Code              │ │
│  └────────────────────────────────┘ │
│  ┌────────────────────────────────┐ │
│  │  2. Install Dependencies       │ │
│  └────────────────────────────────┘ │
│  ┌────────────────────────────────┐ │
│  │  3. Run Tests                  │ │
│  └────────────────────────────────┘ │
│  ┌────────────────────────────────┐ │
│  │  4. Build Application          │ │
│  └────────────────────────────────┘ │
│  ┌────────────────────────────────┐ │
│  │  5. Build Docker Images        │ │
│  └────────────────────────────────┘ │
│  ┌────────────────────────────────┐ │
│  │  6. Deploy (if main branch)    │ │
│  └────────────────────────────────┘ │
└─────────────────────────────────────┘
      │
      ▼
┌─────────────┐
│ Production  │
│ Environment │
└─────────────┘
```

This architecture ensures:
- ✅ Scalability
- ✅ Security
- ✅ Maintainability
- ✅ Performance
- ✅ Reliability
