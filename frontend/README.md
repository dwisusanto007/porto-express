# Product CRUD Frontend

React application with TypeScript for managing products.

## Features

- User authentication (Register/Login)
- Product listing with grid layout
- Create, update, and delete products
- Protected routes
- Responsive design
- Context API for state management

## Environment Variables

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Installation

```bash
npm install
```

## Development

```bash
npm start
```

Runs on http://localhost:3000

## Production Build

```bash
npm run build
```

## Pages

- `/login` - User login
- `/register` - User registration
- `/products` - Product management (protected)

## Components

- `Navbar` - Navigation bar with auth status
- `PrivateRoute` - Protected route wrapper
- `ProductForm` - Create/Edit product form
- `ProductList` - Display products in grid
