# API Tests

## Product API

GET /api/products

Expected Response:

[
 {"id":1,"name":"Laptop"},
 {"id":2,"name":"Mobile"}
]

---

## Pricing API

GET /api/pricing

Expected Response:

{
 "productId":1,
 "price":50000
}