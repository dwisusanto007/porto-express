# Postman Collection Guide

## Import Collection

1. Open Postman
2. Click "Import" button
3. Select `Product-CRUD-API.postman_collection.json`
4. Collection will be imported with all endpoints

## Setup Environment

### Option 1: Use Collection Variables (Recommended)
The collection already has variables configured:
- `baseUrl`: http://localhost:5000/api
- `token`: (auto-populated after login)

### Option 2: Create Environment
1. Create new environment in Postman
2. Add variables:
   - `baseUrl`: http://localhost:5000/api
   - `token`: (leave empty, will be set automatically)

## Usage Flow

### 1. Register or Login
- Run "Register User" to create a new account
- OR run "Login User" with existing credentials
- Token will be automatically saved to collection variables

### 2. Test Authentication
- Run "Get Current User" to verify token is working

### 3. Product Operations
- **Get All Products**: No authentication required
- **Get Single Product**: No authentication required
- **Create Product**: Requires authentication (token auto-included)
- **Update Product**: Requires authentication + product ID
- **Delete Product**: Requires authentication + product ID

## Notes

- Token is automatically extracted and saved after successful login/register
- Replace `:id` parameter with actual product ID for single product operations
- All authenticated requests automatically include the Bearer token
- Test scripts handle token management automatically

## Sample Data

### Register/Login
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Product
```json
{
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 1299.99,
  "stock": 15,
  "category": "Electronics",
  "imageUrl": "https://via.placeholder.com/300"
}
```
