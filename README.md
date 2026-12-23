# REST API - Products

A simple REST API built with Node.js (no external dependencies) that implements CRUD operations on a Products resource.

## Prerequisites

- Node.js (v14+)
- No npm packages required - uses only built-in modules

## Installation

Simply clone/download the files and run:

```bash
npm start
```

Or run directly:
```bash
node server.js
```

## Available Endpoints

| Method | Endpoint | Description | Status Code |
|--------|----------|-------------|-------------|
| GET | /products | Get all products | 200 |
| GET | /products/:id | Get single product by ID | 200/404 |
| POST | /products | Create new product | 201/400 |
| PUT | /products/:id | Update product by ID | 200/404 |
| DELETE | /products/:id | Delete product by ID | 200/404 |

## Sample Data

Initial products are pre-loaded:
- Product ID 1: Laptop ($999.99, 50 qty)
- Product ID 2: Mouse ($29.99, 200 qty)
- Product ID 3: Keyboard ($79.99, 150 qty)

## Example Usage (curl)

### GET all products
```bash
curl http://localhost:3000/products
```

### GET single product
```bash
curl http://localhost:3000/products/1
```

### POST (create) product
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Monitor","price":299.99,"quantity":75}'
```

### PUT (update) product
```bash
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"price":899.99}'
```

### DELETE product
```bash
curl -X DELETE http://localhost:3000/products/1
```

## Status Codes Used

- **200 OK** - Successful GET, PUT
- **201 Created** - Successful POST
- **204 No Content** - (for delete without body)
- **400 Bad Request** - Missing or invalid JSON body
- **404 Not Found** - Resource doesn't exist
- **405 Method Not Allowed** - Wrong HTTP method for endpoint

## Design Decisions

1. **In-memory storage**: Data is lost on server restart - suitable for demonstration/testing
2. **No external dependencies**: Uses only Node.js built-in `http` and `url` modules
3. **CORS enabled**: `Access-Control-Allow-Origin: *` for easy testing
4. **Auto-incrementing IDs**: New products get sequentially incremented IDs
