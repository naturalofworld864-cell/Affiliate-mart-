# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

### POST /api/auth/register
Create a new user account.

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"  // optional: "user" or "affiliate"
}
```

**Response:** `201 Created`
```json
{
  "message": "Registration successful",
  "token": "jwt_token_here",
  "user": { "name": "John Doe", "email": "john@example.com", "role": "user" }
}
```

### POST /api/auth/login
Authenticate and receive a JWT token.

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": { ... }
}
```

### GET /api/auth/me
Get the authenticated user's profile. Requires `Authorization: Bearer <token>`.

---

## Products

### GET /api/products
List products with filtering, search, sorting, and pagination.

**Query Parameters:**
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 12 | Items per page (max 50) |
| category | string | — | Filter by category |
| search | string | — | Text search |
| sort | string | newest | price, -price, rating, -rating, newest |
| minPrice | number | — | Minimum price |
| maxPrice | number | — | Maximum price |
| featured | boolean | — | Featured products only |

### GET /api/products/categories
Get list of categories with product counts.

### GET /api/products/:slug
Get a single product by URL slug.

### POST /api/products (Admin)
Create a new product. Requires admin auth.

### PUT /api/products/:id (Admin)
Update a product. Requires admin auth.

### DELETE /api/products/:id (Admin)
Soft-delete a product. Requires admin auth.

### POST /api/products/:id/reviews
Add a review to a product. Requires auth.

**Body:**
```json
{
  "rating": 5,
  "comment": "Great product!"
}
```

---

## Affiliate Tracking

### POST /api/affiliate/click
Track an affiliate click.

**Body:**
```json
{
  "productId": "product_id_here",
  "affiliateCode": "JANE2024"
}
```

### POST /api/affiliate/conversion (Affiliate/Admin)
Record a conversion.

**Body:**
```json
{
  "clickId": "click_id_here",
  "value": 299.99
}
```

### GET /api/affiliate/stats (Affiliate/Admin)
Get affiliate performance statistics.

### GET /api/affiliate/clicks (Affiliate/Admin)
Get click history with pagination.

---

## Admin

All admin endpoints require admin authentication.

### GET /api/admin/dashboard
Get dashboard overview: user count, product count, clicks, conversions, revenue, top products, recent clicks.

### GET /api/admin/users
List all users with pagination, role filter, and search.

### PUT /api/admin/users/:id
Update user role or active status.

### GET /api/admin/analytics
Get click/conversion analytics aggregated by day and category.

**Query:** `?days=30`

---

## Blog

### GET /api/blog
List published blog posts with pagination.

### GET /api/blog/:slug
Get a single blog post by slug. Increments view count.

### POST /api/blog (Admin)
Create a blog post.

### PUT /api/blog/:id (Admin)
Update a blog post.

### DELETE /api/blog/:id (Admin)
Delete a blog post.

---

## Analytics (Python Service)

These endpoints proxy to the Python FastAPI service.

### GET /api/analytics/recommendations/:productId
Get product recommendations based on similarity scoring.

### GET /api/analytics/performance
Get performance metrics with daily breakdown.

**Query:** `?days=30`

### GET /api/analytics/trends
Get trend data for charts.

---

## Python Service Direct Endpoints

Base URL: `http://localhost:8000`

### GET /api/analytics/performance?days=30
### GET /api/analytics/categories?days=30
### GET /api/analytics/top-products?days=30&limit=10
### GET /api/analytics/trends?days=30
### GET /api/recommendations/:productId?limit=6
### GET /api/recommendations/trending/products?days=7&limit=10
### GET /health

---

## Error Responses

All errors follow this format:
```json
{
  "message": "Error description",
  "errors": [
    { "field": "email", "message": "Valid email is required" }
  ]
}
```

Common HTTP status codes:
- `400` — Validation error or bad request
- `401` — Authentication required
- `403` — Insufficient permissions
- `404` — Resource not found
- `429` — Rate limit exceeded
- `500` — Internal server error
