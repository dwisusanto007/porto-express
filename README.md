# Product CRUD API - Full Stack Portfolio

A professional full-stack application demonstrating CRUD operations with JWT authentication, built with modern technologies and best practices.

## 🚀 Tech Stack

### Frontend
- React.js 18
- TypeScript
- Axios for API calls
- React Router for navigation
- Tailwind CSS for styling

### Backend
- Node.js
- Express.js
- TypeScript
- JWT Authentication
- MongoDB with Mongoose
- Swagger/OpenAPI documentation

### DevOps & Tools
- Docker & Docker Compose
- Git version control
- CI/CD with GitHub Actions
- Postman collection included

## 📋 Features

- ✅ Complete CRUD operations for products
- ✅ JWT-based authentication (register, login, logout)
- ✅ Protected routes and API endpoints
- ✅ Input validation and error handling
- ✅ RESTful API design
- ✅ Swagger API documentation
- ✅ Docker containerization
- ✅ CI/CD pipeline
- ✅ Postman collection for testing

## 🏗️ Project Structure

```
.
├── backend/                 # Express.js API
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Custom middleware
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── utils/          # Utility functions
│   │   └── server.ts       # Entry point
│   ├── Dockerfile
│   └── package.json
├── frontend/               # React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── context/       # React context
│   │   └── App.tsx
│   ├── Dockerfile
│   └── package.json
├── postman/               # Postman collection
├── docker-compose.yml     # Docker orchestration
└── .github/workflows/     # CI/CD pipelines
```

## 🛠️ Local Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB (local or Atlas)
- Docker & Docker Compose (optional)

### Option 1: Docker Setup (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd product-crud-api
   ```

2. **Create environment files**
   ```bash
   # Backend .env
   cp backend/.env.example backend/.env
   ```

3. **Start with Docker Compose**
   ```bash
   docker-compose up --build
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Swagger Docs: http://localhost:5000/api-docs
   - MongoDB: localhost:27017

### Option 2: Manual Setup

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/product-crud
   JWT_SECRET=your-super-secret-jwt-key-change-this
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

4. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

5. **Run the backend**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm run build
   npm start
   ```

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```
   
   Update with:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Run the frontend**
   ```bash
   npm start
   ```

## 📚 API Documentation

### Swagger UI
Access interactive API documentation at: http://localhost:5000/api-docs

### Postman Collection
Import the Postman collection from `postman/Product-CRUD-API.postman_collection.json`

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (protected)
- `PUT /api/products/:id` - Update product (protected)
- `DELETE /api/products/:id` - Delete product (protected)

## 🧪 Testing

### Using Postman
1. Import the collection from `postman/` directory
2. Set environment variables (baseUrl, token)
3. Run the requests in order

### Manual Testing
```bash
# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Create product (use token from login)
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Product 1","description":"Description","price":99.99,"stock":10}'
```

## 🚢 Deployment

### Docker Deployment
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Environment Variables for Production
Ensure all sensitive data is properly configured:
- `JWT_SECRET` - Strong secret key
- `MONGODB_URI` - Production database URL
- `NODE_ENV=production`

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Input validation and sanitization
- CORS configuration
- Rate limiting
- Helmet.js security headers

## 👨‍💻 Developer

**Full Stack Developer**
- 4+ years of experience
- Specialized in MERN stack
- Expert in REST API design and implementation
- DevOps and CI/CD implementation

## 📝 License

MIT License - feel free to use this project for your portfolio

## 🤝 Contributing

This is a portfolio project, but suggestions and feedback are welcome!

## 📧 Contact

For any inquiries, please reach out through the repository issues.
