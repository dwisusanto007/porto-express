# Quick Start Guide

Get the Product CRUD API running in 5 minutes!

## Prerequisites

- Docker & Docker Compose installed
- OR Node.js 18+ and MongoDB installed

## Option 1: Docker (Fastest) 🚀

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd product-crud-api

# 2. Start everything with Docker Compose
docker-compose up --build

# 3. Access the application
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# Swagger: http://localhost:5000/api-docs
```

That's it! The application is running.

## Option 2: Manual Setup

### Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start MongoDB (in separate terminal)
mongod

# Run backend
npm run dev
```

Backend running on http://localhost:5000

### Frontend

```bash
# Navigate to frontend (new terminal)
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Run frontend
npm start
```

Frontend running on http://localhost:3000

## First Steps

1. **Register a User**
   - Go to http://localhost:3000
   - Click "Register"
   - Create an account

2. **Create Products**
   - After login, you'll see the Products page
   - Click "Add Product"
   - Fill in the form and submit

3. **Test the API**
   - Import Postman collection from `postman/` folder
   - Or visit Swagger docs at http://localhost:5000/api-docs

## Default Ports

- Frontend: `3000`
- Backend: `5000`
- MongoDB: `27017`

## Stopping the Application

### Docker
```bash
docker-compose down
```

### Manual
Press `Ctrl+C` in each terminal

## Next Steps

- Read [README.md](README.md) for detailed documentation
- Check [DOCUMENTATION.md](DOCUMENTATION.md) for architecture details
- Import Postman collection for API testing
- Explore Swagger documentation

## Need Help?

- Check logs: `docker-compose logs`
- Verify services: `docker-compose ps`
- Restart: `docker-compose restart`

Happy coding! 🎉
