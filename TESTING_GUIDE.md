# Testing Guide

Complete guide for testing the Product CRUD API.

## Table of Contents

1. [Manual Testing](#manual-testing)
2. [Postman Testing](#postman-testing)
3. [Swagger Testing](#swagger-testing)
4. [cURL Testing](#curl-testing)
5. [Frontend Testing](#frontend-testing)

## Manual Testing

### Prerequisites

Ensure the application is running:
```bash
docker-compose up
```

Or manually start backend and frontend.

## Postman Testing

### Setup

1. **Import Collection**
   ```
   File → Import → postman/Product-CRUD-API.postman_collection.json
   ```

2. **Verify Variables**
   - `baseUrl`: http://localhost:5000/api
   - `token`: (auto-populated after login)

### Test Sequence

#### 1. Register New User

**Endpoint**: `POST /api/auth/register`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response** (201):
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Validation**:
- ✅ Status code is 201
- ✅ Token is returned
- ✅ Token is saved to collection variable

#### 2. Login User

**Endpoint**: `POST /api/auth/login`

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response** (200):
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Validation**:
- ✅ Status code is 200
- ✅ Token is returned
- ✅ User data is correct

#### 3. Get Current User

**Endpoint**: `GET /api/auth/me`

**Headers**:
```
Authorization: Bearer {{token}}
```

**Expected Response** (200):
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Validation**:
- ✅ Status code is 200
- ✅ User data matches logged-in user
- ✅ Password is not returned

#### 4. Create Product

**Endpoint**: `POST /api/products`

**Headers**:
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Request Body**:
```json
{
  "name": "Laptop",
  "description": "High-performance laptop for developers",
  "price": 1299.99,
  "stock": 15,
  "category": "Electronics",
  "imageUrl": "https://via.placeholder.com/300"
}
```

**Expected Response** (201):
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Laptop",
    "description": "High-performance laptop for developers",
    "price": 1299.99,
    "stock": 15,
    "category": "Electronics",
    "imageUrl": "https://via.placeholder.com/300",
    "createdBy": "...",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Validation**:
- ✅ Status code is 201
- ✅ Product is created with all fields
- ✅ createdBy references the user
- ✅ Save product _id for next tests

#### 5. Get All Products

**Endpoint**: `GET /api/products`

**Expected Response** (200):
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "...",
      "name": "Laptop",
      "description": "High-performance laptop for developers",
      "price": 1299.99,
      "stock": 15,
      "category": "Electronics",
      "imageUrl": "https://via.placeholder.com/300",
      "createdBy": {
        "_id": "...",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

**Validation**:
- ✅ Status code is 200
- ✅ Array of products returned
- ✅ Count matches array length
- ✅ createdBy is populated

#### 6. Get Single Product

**Endpoint**: `GET /api/products/:id`

Replace `:id` with actual product ID from previous step.

**Expected Response** (200):
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Laptop",
    ...
  }
}
```

**Validation**:
- ✅ Status code is 200
- ✅ Correct product returned

#### 7. Update Product

**Endpoint**: `PUT /api/products/:id`

**Headers**:
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Request Body**:
```json
{
  "name": "Updated Laptop",
  "price": 1199.99,
  "stock": 20
}
```

**Expected Response** (200):
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Updated Laptop",
    "price": 1199.99,
    "stock": 20,
    ...
  }
}
```

**Validation**:
- ✅ Status code is 200
- ✅ Product fields updated
- ✅ updatedAt timestamp changed

#### 8. Delete Product

**Endpoint**: `DELETE /api/products/:id`

**Headers**:
```
Authorization: Bearer {{token}}
```

**Expected Response** (200):
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

**Validation**:
- ✅ Status code is 200
- ✅ Success message returned
- ✅ Product no longer in database

### Error Testing

#### Invalid Login

**Request**:
```json
{
  "email": "wrong@example.com",
  "password": "wrongpassword"
}
```

**Expected Response** (401):
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

#### Unauthorized Access

Try creating product without token.

**Expected Response** (401):
```json
{
  "success": false,
  "message": "Not authorized, no token"
}
```

#### Product Not Found

**Expected Response** (404):
```json
{
  "success": false,
  "message": "Product not found"
}
```

## Swagger Testing

### Access Swagger UI

Navigate to: http://localhost:5000/api-docs

### Testing Flow

1. **Authorize**
   - Click "Authorize" button
   - Enter: `Bearer YOUR_TOKEN_HERE`
   - Click "Authorize"

2. **Test Endpoints**
   - Expand any endpoint
   - Click "Try it out"
   - Fill in parameters
   - Click "Execute"
   - View response

### Advantages
- Interactive documentation
- No additional tools needed
- See request/response schemas
- Test directly in browser

## cURL Testing

### Register User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "password123"
  }'
```

### Login User

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jane@example.com",
    "password": "password123"
  }'
```

Save the token from response.

### Get Current User

```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create Product

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Smartphone",
    "description": "Latest model smartphone",
    "price": 899.99,
    "stock": 25,
    "category": "Electronics"
  }'
```

### Get All Products

```bash
curl -X GET http://localhost:5000/api/products
```

### Get Single Product

```bash
curl -X GET http://localhost:5000/api/products/PRODUCT_ID_HERE
```

### Update Product

```bash
curl -X PUT http://localhost:5000/api/products/PRODUCT_ID_HERE \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Updated Smartphone",
    "price": 799.99
  }'
```

### Delete Product

```bash
curl -X DELETE http://localhost:5000/api/products/PRODUCT_ID_HERE \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Frontend Testing

### Manual UI Testing

1. **Registration Flow**
   - Navigate to http://localhost:3000
   - Click "Register"
   - Fill in form with valid data
   - Submit
   - Verify redirect to products page
   - Verify user name in navbar

2. **Login Flow**
   - Click "Logout"
   - Click "Login"
   - Enter credentials
   - Submit
   - Verify redirect to products page

3. **Create Product**
   - Click "Add Product"
   - Fill in all fields
   - Submit
   - Verify product appears in list
   - Verify form closes

4. **Edit Product**
   - Click "Edit" on a product
   - Modify fields
   - Submit
   - Verify changes reflected
   - Verify form closes

5. **Delete Product**
   - Click "Delete" on a product
   - Confirm deletion
   - Verify product removed from list

6. **Protected Routes**
   - Logout
   - Try to access /products directly
   - Verify redirect to login

### Browser Console Testing

Open browser console (F12) and check:
- No JavaScript errors
- Network requests successful
- Token stored in localStorage

```javascript
// Check token
localStorage.getItem('token')

// Clear token (logout)
localStorage.removeItem('token')
```

## Test Checklist

### Authentication
- [ ] User can register with valid data
- [ ] Duplicate email rejected
- [ ] User can login with correct credentials
- [ ] Invalid credentials rejected
- [ ] Token is generated and returned
- [ ] Token is stored in frontend
- [ ] Protected routes require authentication
- [ ] Invalid token rejected

### Products
- [ ] Can create product with auth
- [ ] Cannot create product without auth
- [ ] Can view all products
- [ ] Can view single product
- [ ] Can update own product
- [ ] Can delete own product
- [ ] Product validation works
- [ ] createdBy field populated

### Frontend
- [ ] Registration form works
- [ ] Login form works
- [ ] Logout works
- [ ] Product list displays
- [ ] Product form works (create)
- [ ] Product form works (edit)
- [ ] Delete confirmation works
- [ ] Error messages display
- [ ] Loading states work
- [ ] Protected routes work

### Security
- [ ] Passwords are hashed
- [ ] JWT tokens expire
- [ ] CORS configured
- [ ] Security headers present
- [ ] Input validation works
- [ ] SQL injection prevented
- [ ] XSS prevented

## Performance Testing

### Load Testing (Optional)

Use tools like Apache Bench or Artillery:

```bash
# Install Apache Bench
# macOS: brew install httpd
# Ubuntu: apt-get install apache2-utils

# Test endpoint
ab -n 1000 -c 10 http://localhost:5000/api/products
```

### Metrics to Check
- Response time < 200ms
- No memory leaks
- Database connections managed
- Error rate < 1%

## Troubleshooting

### Common Issues

**401 Unauthorized**
- Check token is valid
- Verify Authorization header format
- Ensure token not expired

**404 Not Found**
- Verify endpoint URL
- Check product ID exists
- Ensure server is running

**500 Server Error**
- Check server logs
- Verify MongoDB connection
- Check environment variables

**CORS Errors**
- Verify CORS configuration
- Check API URL in frontend .env
- Ensure proper headers

## Automated Testing (Future)

Consider adding:
- Jest for unit tests
- Supertest for API tests
- React Testing Library for component tests
- Cypress for E2E tests

## Conclusion

This testing guide covers:
✅ Manual testing procedures
✅ Postman collection usage
✅ Swagger UI testing
✅ cURL command examples
✅ Frontend UI testing
✅ Security validation
✅ Error handling verification

Follow this guide to ensure all features work correctly before deployment.
