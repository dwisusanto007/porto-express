# Product CRUD Backend API

RESTful API built with Node.js, Express, TypeScript, and MongoDB.

## Features

- JWT Authentication
- CRUD operations for products
- Input validation
- Error handling
- Swagger/OpenAPI documentation
- Security best practices (Helmet, CORS, Rate limiting)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (protected)
- `PUT /api/products/:id` - Update product (protected)
- `DELETE /api/products/:id` - Delete product (protected)

## Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/product-crud
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
NODE_ENV=development
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production

```bash
npm run build
npm start
```

## API Documentation

Access Swagger documentation at: http://localhost:5000/api-docs
