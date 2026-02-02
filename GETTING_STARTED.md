# 🚀 Getting Started with Product CRUD API

Welcome! This guide will help you get up and running in minutes.

## 📋 Prerequisites

Choose one of these options:

### Option A: Docker (Easiest)
- Docker Desktop installed
- That's it! 🎉

### Option B: Manual Setup
- Node.js 18+ installed
- MongoDB installed and running
- npm or yarn

## ⚡ Quick Start (Docker)

### 1. Start the Application

```bash
# Clone the repository (if not already done)
git clone <your-repo-url>
cd product-crud-api

# Start everything with one command
docker-compose up --build
```

Wait for the services to start (about 1-2 minutes first time).

### 2. Access the Application

Open your browser:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/api-docs

### 3. Create Your First User

1. Go to http://localhost:3000
2. Click "Register"
3. Fill in:
   - Name: Your Name
   - Email: your@email.com
   - Password: password123
4. Click "Register"

You're now logged in! 🎉

### 4. Create Your First Product

1. Click "Add Product"
2. Fill in:
   - Name: Laptop
   - Description: High-performance laptop
   - Price: 1299.99
   - Stock: 10
   - Category: Electronics
3. Click "Create"

Your first product is created! 🎊

## 🛠️ Manual Setup

### Backend Setup

```bash
# 1. Navigate to backend
cd backend

# 2. Install dependencies
npm install

# 3. Create .env file (already created, but verify)
cat .env

# 4. Start MongoDB (in a separate terminal)
mongod

# 5. Start the backend
npm run dev
```

Backend running at http://localhost:5000 ✅

### Frontend Setup

```bash
# 1. Navigate to frontend (new terminal)
cd frontend

# 2. Install dependencies
npm install

# 3. Verify .env file
cat .env

# 4. Start the frontend
npm start
```

Frontend running at http://localhost:3000 ✅

## 🧪 Test the API

### Option 1: Swagger UI (Easiest)

1. Go to http://localhost:5000/api-docs
2. Click "Try it out" on any endpoint
3. Fill in the parameters
4. Click "Execute"

### Option 2: Postman

1. Open Postman
2. Import collection from `postman/Product-CRUD-API.postman_collection.json`
3. Run "Register User" request
4. Token is automatically saved
5. Try other requests

### Option 3: cURL

```bash
# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Get all products
curl http://localhost:5000/api/products
```

## 📱 Using the Frontend

### Registration Flow
1. Click "Register" in the navbar
2. Fill in your details
3. Submit the form
4. You're automatically logged in

### Login Flow
1. Click "Login" in the navbar
2. Enter your credentials
3. Submit the form
4. Redirected to products page

### Managing Products

**Create Product:**
1. Click "Add Product" button
2. Fill in the form
3. Click "Create"

**Edit Product:**
1. Click "Edit" on any product card
2. Modify the fields
3. Click "Update"

**Delete Product:**
1. Click "Delete" on any product card
2. Confirm the deletion

## 🎯 What to Try

### Basic Flow
1. ✅ Register a new user
2. ✅ Login with credentials
3. ✅ Create a product
4. ✅ Edit the product
5. ✅ Delete the product
6. ✅ Logout

### API Testing
1. ✅ Visit Swagger docs
2. ✅ Import Postman collection
3. ✅ Test all endpoints
4. ✅ Try error cases

### Code Exploration
1. ✅ Check backend structure
2. ✅ Review React components
3. ✅ Examine TypeScript types
4. ✅ Study authentication flow

## 📚 Next Steps

### Learn More
- Read [README.md](README.md) for full documentation
- Check [DOCUMENTATION.md](DOCUMENTATION.md) for architecture
- Review [TESTING_GUIDE.md](TESTING_GUIDE.md) for testing
- Study [DEPLOYMENT.md](DEPLOYMENT.md) for deployment

### Customize
- Modify the UI styling
- Add new product fields
- Implement new features
- Extend the API

### Deploy
- Follow deployment guide
- Set up production database
- Configure environment variables
- Deploy to cloud

## 🐛 Troubleshooting

### Docker Issues

**Containers won't start:**
```bash
# Stop all containers
docker-compose down

# Remove volumes
docker-compose down -v

# Rebuild and start
docker-compose up --build
```

**Port already in use:**
```bash
# Check what's using the port
lsof -i :3000  # or :5000, :27017

# Kill the process or change ports in docker-compose.yml
```

### Manual Setup Issues

**MongoDB connection failed:**
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB
mongod

# Or use MongoDB service
brew services start mongodb-community  # macOS
sudo systemctl start mongod            # Linux
```

**Backend won't start:**
```bash
# Check Node version
node --version  # Should be 18+

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check .env file exists
ls -la .env
```

**Frontend won't start:**
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install

# Check .env file
cat .env
```

### Common Errors

**401 Unauthorized:**
- Make sure you're logged in
- Check token is valid
- Try logging in again

**404 Not Found:**
- Verify the URL is correct
- Check backend is running
- Ensure product ID exists

**CORS Error:**
- Check backend is running on port 5000
- Verify frontend .env has correct API URL
- Restart both services

## 💡 Tips

### Development
- Use `npm run dev` for hot reload
- Check browser console for errors
- Use React DevTools for debugging
- Monitor backend logs

### Testing
- Start with Swagger UI (easiest)
- Use Postman for complex scenarios
- Test error cases
- Verify all CRUD operations

### Learning
- Read the code comments
- Study the TypeScript types
- Review the architecture
- Understand the auth flow

## 🎓 Learning Path

### Beginner
1. Start the application
2. Use the UI to create/edit/delete products
3. Explore Swagger documentation
4. Import Postman collection

### Intermediate
1. Review backend code structure
2. Study React components
3. Understand authentication flow
4. Modify existing features

### Advanced
1. Add new features
2. Implement tests
3. Optimize performance
4. Deploy to production

## 📞 Getting Help

### Documentation
- [README.md](README.md) - Main documentation
- [QUICKSTART.md](QUICKSTART.md) - 5-minute guide
- [TESTING_GUIDE.md](TESTING_GUIDE.md) - Testing procedures
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment guide

### Resources
- Check Swagger docs for API reference
- Review Postman collection for examples
- Read code comments for explanations
- Study architecture diagrams

### Support
- Create GitHub issue
- Check existing documentation
- Review troubleshooting section
- Test with provided examples

## ✅ Checklist

Before you start coding:

- [ ] Application is running
- [ ] Can access frontend (localhost:3000)
- [ ] Can access backend (localhost:5000)
- [ ] Can access Swagger (localhost:5000/api-docs)
- [ ] Created a test user
- [ ] Created a test product
- [ ] Tested CRUD operations
- [ ] Imported Postman collection
- [ ] Read main README
- [ ] Explored the code

## 🎉 You're Ready!

You now have:
- ✅ Running application
- ✅ Test user created
- ✅ Understanding of basic flow
- ✅ Access to documentation
- ✅ Testing tools ready

Start building and learning! 🚀

---

**Need more help?** Check the other documentation files or create an issue on GitHub.

**Ready to deploy?** Follow [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment.

**Want to learn more?** Read [DOCUMENTATION.md](DOCUMENTATION.md) for technical details.
