# API Endpoints Documentation

This document describes the paginated API endpoints for fetching data from the three tables.

## Base URL
```
http://localhost:3000
```

## CORS Configuration
✅ **CORS is enabled for all origins** - You can make API calls from any frontend application, browser, or client.

### Allowed:
- **Origins**: All origins (`*`)
- **Methods**: GET, POST, PUT, DELETE, PATCH, OPTIONS
- **Headers**: Content-Type, Authorization, Accept
- **Credentials**: Supported

## Endpoints

### 1. Users Endpoint
**GET** `/users`

Fetch paginated list of users with optional search functionality.

#### Query Parameters:
- `page` (optional): Page number (default: 1, min: 1)
- `limit` (optional): Items per page (default: 10, min: 1, max: 100)
- `search` (optional): Search term for name or email

#### Example Requests:
```bash
# Get first page with default limit
GET /users

# Get page 2 with 20 items per page
GET /users?page=2&limit=20

# Search for users with "john" in name or email
GET /users?search=john

# Combined pagination and search
GET /users?page=1&limit=5&search=smith
```

#### Response Format:
```json
{
  "data": [
    {
      "id": 1,
      "name": "John Smith",
      "email": "john.smith0@gmail.com",
      "created_at": "2025-01-22T17:20:30.000Z",
      "updated_at": "2025-01-22T17:20:30.000Z"
    },
    {
      "id": 2,
      "name": "Jane Johnson",
      "email": "jane.johnson1@yahoo.com",
      "created_at": "2025-01-22T17:20:30.000Z",
      "updated_at": "2025-01-22T17:20:30.000Z"
    }
  ],
  "total": 200,
  "page": 1,
  "limit": 10,
  "totalPages": 20,
  "hasNext": true,
  "hasPrev": false
}
```

### 2. Products Endpoint
**GET** `/products`

Fetch paginated list of products with optional search functionality.

#### Query Parameters:
- `page` (optional): Page number (default: 1, min: 1)
- `limit` (optional): Items per page (default: 10, min: 1, max: 100)
- `search` (optional): Search term for name, description, or category

#### Example Requests:
```bash
# Get first page with default limit
GET /products

# Get page 3 with 15 items per page
GET /products?page=3&limit=15

# Search for products with "laptop" in name, description, or category
GET /products?search=laptop

# Search for products in "Electronics" category
GET /products?search=Electronics
```

#### Response Format:
```json
{
  "data": [
    {
      "id": 1,
      "name": "Wireless Headphones 1",
      "description": "High-quality wireless headphones perfect for everyday use...",
      "price": 299.99,
      "stock_quantity": 45,
      "category": "Electronics",
      "sku": "SKU-000001",
      "created_at": "2025-01-22T17:20:30.000Z",
      "updated_at": "2025-01-22T17:20:30.000Z"
    },
    {
      "id": 2,
      "name": "Smart Watch 2",
      "description": "High-quality smart watch perfect for everyday use...",
      "price": 199.99,
      "stock_quantity": 30,
      "category": "Electronics",
      "sku": "SKU-000002",
      "created_at": "2025-01-22T17:20:30.000Z",
      "updated_at": "2025-01-22T17:20:30.000Z"
    }
  ],
  "total": 200,
  "page": 1,
  "limit": 10,
  "totalPages": 20,
  "hasNext": true,
  "hasPrev": false
}
```

### 3. Orders Endpoint
**GET** `/orders`

Fetch paginated list of orders with optional search functionality.

#### Query Parameters:
- `page` (optional): Page number (default: 1, min: 1)
- `limit` (optional): Items per page (default: 10, min: 1, max: 100)
- `search` (optional): Search term for customer name, email, or status

#### Example Requests:
```bash
# Get first page with default limit
GET /orders

# Get page 5 with 25 items per page
GET /orders?page=5&limit=25

# Search for orders by customer name
GET /orders?search=john

# Search for orders with "pending" status
GET /orders?search=pending
```

#### Response Format:
```json
{
  "data": [
    {
      "id": 1,
      "customer_name": "John Smith",
      "customer_email": "john.smith0@example.com",
      "shipping_address": "1234 Main St, New York, NY 10001",
      "total_amount": 299.99,
      "status": "pending",
      "payment_method": "Credit Card",
      "notes": "Special instructions for order 1",
      "created_at": "2025-01-22T17:20:30.000Z",
      "updated_at": "2025-01-22T17:20:30.000Z"
    },
    {
      "id": 2,
      "customer_name": "Jane Johnson",
      "customer_email": "jane.johnson1@example.com",
      "shipping_address": "5678 Oak Ave, Los Angeles, CA 90210",
      "total_amount": 149.99,
      "status": "processing",
      "payment_method": "PayPal",
      "notes": null,
      "created_at": "2025-01-22T17:20:30.000Z",
      "updated_at": "2025-01-22T17:20:30.000Z"
    }
  ],
  "total": 200,
  "page": 1,
  "limit": 10,
  "totalPages": 20,
  "hasNext": true,
  "hasPrev": false
}
```

## Features

### ✅ Pagination
- Configurable page size (1-100 items per page)
- Page navigation with `hasNext` and `hasPrev` indicators
- Total count and total pages information

### ✅ Search
- Full-text search across relevant fields
- Case-insensitive search
- Partial matching support

### ✅ Sorting
- Results are sorted by ID in ascending order (1, 2, 3, ...)
- Consistent ordering for pagination

### ✅ Validation
- Input validation for pagination parameters
- Error handling for invalid requests

## Testing the Endpoints

1. **Start the application:**
   ```bash
   npm run start:dev
   ```

2. **Test with curl:**
   ```bash
   # Test users endpoint
   curl "http://localhost:3000/users?page=1&limit=5"
   
   # Test products endpoint
   curl "http://localhost:3000/products?search=Electronics&limit=10"
   
   # Test orders endpoint
   curl "http://localhost:3000/orders?page=2&limit=20"
   ```

3. **Test in browser:**
   - Open `http://localhost:3000/users`
   - Open `http://localhost:3000/products`
   - Open `http://localhost:3000/orders`

4. **Test CORS from frontend:**
   ```javascript
   // Example fetch from any frontend application
   fetch('http://localhost:3000/users?page=1&limit=10')
     .then(response => response.json())
     .then(data => console.log(data))
     .catch(error => console.error('Error:', error));
   ```

5. **Test CORS with different origins:**
   ```bash
   # Test with specific origin header
   curl -H "Origin: http://localhost:3001" \
        -H "Access-Control-Request-Method: GET" \
        -H "Access-Control-Request-Headers: Content-Type" \
        -X OPTIONS \
        http://localhost:3000/users
   ```
