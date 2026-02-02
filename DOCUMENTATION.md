# Product CRUD API - Technical Documentation

## Architecture Overview

This is a full-stack MERN application with TypeScript, following modern best practices and industry standards.

### Technology Stack

**Frontend:**
- React 18 with TypeScript
- React Router for navigation
- Context API for state management
- Axios for HTTP requests
- CSS3 for styling

**Backend:**
- Node.js with Express.js
- TypeScript for type safety
- MongoDB with Mongoose ODM
- JWT for authentication
- Swagger for API documentation

**DevOps:**
- Docker & Docker Compose
- GitHub Actions for CI/CD
- Nginx as reverse proxy

## Project Structure

```
product-crud-api/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   │   ├── database.ts  # MongoDB connection
│   │   │   └── swagger.ts   # Swagger setup
│   │   ├── controllers/     # Request handlers
│   │   │   ├── authController.ts
│   │   │   └── productController.ts
│   │   ├── middleware/      # Custom middleware
│   │   │   ├── auth.ts      # JWT verification
│   │   │   └── errorHandler.ts
│   │   ├── models/          # Mongoose models
│   │   │   ├── User.ts
│   │   │   └── Product.ts
│   │   ├── routes/          # API routes
│   │   │   ├── authRoutes.ts
│   │   │   └── productRoutes.ts
│   │   ├── utils/           # Utility functions
│   │   │   └── generateToken.ts
│   │   └── server.ts        # Application entry point
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Navbar.tsx
│   │   │   ├── PrivateRoute.tsx
│   │   │   ├── ProductForm.tsx
│   │   │   └── ProductList.tsx
│   │   ├── context/         # React Context
│   │   │   └── AuthContext.tsx
│   │   ├── pages/           # Page components
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   └── Products.tsx
│   │   ├── services/        # API services
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── postman/                 # API testing
│   └── Product-CRUD-API.postman_collection.json
├── .github/workflows/       # CI/CD
│   └── ci-cd.yml
├── docker-compose.yml
└── README.md
```

## Database Schema

### User Model
```typescript
{
  name: String (required)
  email: String (required, unique)
  password: String (required, hashed)
  createdAt: Date
}
```

### Product Model
```typescript
{
  name: String (required)
  description: String
  price: Number (required)
  stock: Number (default: 0)
  category: String
  imageUrl: String
  createdBy: ObjectId (ref: User)
  createdAt: Date
  updatedAt: Date
}
```

## Authentication Flow

1. User registers or logs in
2. Server validates credentials
3. JWT token generated and returned
4. Client stores token in localStorage
5. Token included in Authorization header for protected routes
6. Server verifies token using middleware
7. Request processed if token valid

## API Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "count": 10  // for list endpoints
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message"
}
```

## Security Features

1. **Password Hashing**: bcrypt with salt rounds
2. **JWT Authentication**: Secure token-based auth
3. **CORS**: Configured for cross-origin requests
4. **Helmet**: Security headers
5. **Rate Limiting**: Prevent abuse
6. **Input Validation**: Mongoose validators
7. **Environment Variables**: Sensitive data protection

## Docker Setup

### Services
- **MongoDB**: Database service on port 27017
- **Backend**: Express API on port 5000
- **Frontend**: React app on port 3000 (via Nginx)

### Networks
All services connected via `product-crud-network` bridge network

### Volumes
- `mongodb_data`: Persistent database storage

## CI/CD Pipeline

### Stages
1. **Backend Tests**: Install, build, lint
2. **Frontend Tests**: Install, build
3. **Docker Build**: Build images for both services
4. **Deploy**: Deployment notification (main branch only)

### Triggers
- Push to main or develop branches
- Pull requests to main branch

## Development Workflow

1. Clone repository
2. Create feature branch
3. Make changes
4. Test locally with Docker Compose
5. Commit and push
6. Create pull request
7. CI/CD runs automatically
8. Merge after approval

## Testing with Postman

1. Import collection from `postman/` directory
2. Register a new user
3. Token automatically saved
4. Test all endpoints
5. Verify CRUD operations

## Deployment Considerations

### Environment Variables
- Use strong JWT_SECRET in production
- Configure proper MONGODB_URI
- Set NODE_ENV=production
- Update CORS origins

### Scaling
- Use MongoDB Atlas for database
- Deploy backend to cloud (AWS, Heroku, DigitalOcean)
- Deploy frontend to CDN (Netlify, Vercel)
- Use load balancer for multiple instances

### Monitoring
- Implement logging (Winston, Morgan)
- Error tracking (Sentry)
- Performance monitoring (New Relic)
- Uptime monitoring

## Best Practices Implemented

1. **TypeScript**: Type safety throughout
2. **Separation of Concerns**: MVC pattern
3. **Error Handling**: Centralized error handler
4. **Validation**: Input validation at model level
5. **Security**: Multiple security layers
6. **Documentation**: Swagger/OpenAPI specs
7. **Version Control**: Git with meaningful commits
8. **Containerization**: Docker for consistency
9. **CI/CD**: Automated testing and deployment
10. **Code Quality**: Linting and formatting

## Performance Optimizations

1. **Database Indexing**: Email field indexed
2. **Connection Pooling**: MongoDB connection reuse
3. **Caching**: Browser caching via Nginx
4. **Compression**: Gzip compression
5. **Lazy Loading**: React code splitting potential

## Future Enhancements

- [ ] Unit and integration tests
- [ ] File upload for product images
- [ ] Pagination for product list
- [ ] Search and filter functionality
- [ ] User roles and permissions
- [ ] Product categories management
- [ ] Order management system
- [ ] Email notifications
- [ ] Password reset functionality
- [ ] Social authentication
- [ ] API rate limiting per user
- [ ] Caching with Redis
- [ ] WebSocket for real-time updates

## Troubleshooting

### Common Issues

**MongoDB Connection Failed**
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network connectivity

**JWT Token Invalid**
- Check JWT_SECRET matches
- Verify token not expired
- Ensure Bearer prefix in header

**CORS Errors**
- Configure CORS origins
- Check API URL in frontend .env
- Verify request headers

**Docker Issues**
- Run `docker-compose down -v` to clean
- Rebuild with `docker-compose up --build`
- Check logs with `docker-compose logs`

## Support

For issues or questions:
1. Check documentation
2. Review Swagger API docs
3. Test with Postman collection
4. Check application logs
5. Create GitHub issue

## License

MIT License - Free to use for portfolio and learning purposes.
