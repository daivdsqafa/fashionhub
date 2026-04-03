# API Specification

## Auth
- POST /api/auth/register
  - body: { name, email, password }
  - returns token
- POST /api/auth/login
  - body: { email, password }
  - returns token
- GET /api/auth/me
  - Headers: Authorization: Bearer <token>

## Products
- GET /api/products
- GET /api/products/:id
- POST /api/products (admin)
- PUT /api/products/:id (admin)
- DELETE /api/products/:id (admin)

## Categories
- GET /api/categories
- POST /api/categories (admin)

## Users
- GET /api/users (admin)
- PUT /api/users/:id (admin)

## Admin Import
- POST /api/admin/import (admin)
  - body: { url, category }
