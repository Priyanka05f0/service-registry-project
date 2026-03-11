# Dynamic Service Registry for a Cloud-Native Microservices Ecosystem

## Project Overview

This project implements a **cloud-native microservices architecture** with a **custom Service Registry** for dynamic service discovery. In modern distributed systems, microservices are frequently created, scaled, and terminated dynamically. Hardcoding service locations is not scalable or reliable.

To solve this problem, a **Service Registry pattern** is implemented. Services register themselves with the registry when they start and periodically send **heartbeats** to indicate they are alive. Other components such as the **API Gateway** query the registry to dynamically discover available service instances.

This project demonstrates key cloud-native concepts such as:

- Service Discovery
- Service Registration
- Health Checks
- Heartbeats
- Load Balancing
- API Gateway Routing
- Docker Containerization
- Multi-container orchestration with Docker Compose

---

# Architecture

The system consists of four microservices:

1. **Service Registry**
2. **API Gateway**
3. **Product Service**
4. **Pricing Service**

### System Flow

Client requests enter through the **API Gateway**, which queries the **Service Registry** to discover available service instances. The gateway then forwards the request to a healthy service instance.
```
            Client
              |
              |
         API Gateway
              |
      -------------------
      |                 |
 Product Service   Pricing Service
      |
 Service Registry
 ```
 
---

# Services Description

## 1. Service Registry

The **Service Registry** acts as a central directory where all services register themselves.

### Responsibilities

- Accept service registration
- Accept deregistration requests
- Receive heartbeats from services
- Track service health
- Remove stale or unhealthy services
- Provide a list of healthy service instances

### Endpoints

| Endpoint | Method | Description |
|--------|--------|-------------|
| `/registry/register` | POST | Register a service instance |
| `/registry/deregister` | POST | Deregister a service instance |
| `/registry/heartbeat` | POST | Service heartbeat |
| `/registry/services/{serviceName}` | GET | Retrieve healthy instances |

---

## 2. API Gateway

The **API Gateway** acts as the single entry point for all client requests.

### Responsibilities

- Query Service Registry
- Discover healthy service instances
- Route requests to services
- Perform round-robin load balancing
- Provide unified API endpoints

### Endpoints

| Endpoint | Method | Description |
|--------|--------|-------------|
| `/api/products` | GET | Fetch product catalog |
| `/api/pricing` | GET | Fetch product pricing |

---

## 3. Product Service

The **Product Service** provides product catalog data.

### Responsibilities

- Register with the Service Registry
- Send periodic heartbeats
- Provide product data
- Deregister on shutdown

### Endpoint
GET /products

Example Response

```json
[
  { "id": 1, "name": "Laptop" },
  { "id": 2, "name": "Mobile" }
]
```
## 4. Pricing Service
The Pricing Service provides pricing information for products.

Responsibilities
- Register with Service Registry
- Send periodic heartbeats
- Provide pricing data
- Deregister on shutdown

### Endpoint
GET /pricing

Example Response
```json
{
  "productId": 1,
  "price": 50000
}
```

## Health Check
Each service exposes a standardized health endpoint.

GET /health

Response:
```json
{
  "status": "UP"
}
```

This endpoint helps determine if the service is alive and functioning correctly.

## Project Structure
```
service-registry-project
│
├── service-registry
│   ├── src
│   │   └── server.js
│   ├── Dockerfile
│   └── package.json
│
├── product-service
│   ├── src
│   │   └── server.js
│   ├── Dockerfile
│   └── package.json
│
├── pricing-service
│   ├── src
│   │   └── server.js
│   ├── Dockerfile
│   └── package.json
│
├── api-gateway
│   ├── src
│   │   └── server.js
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
├── .env.example
└── README.md
```

## Environment Variables
Example .env.example
```
REGISTRY_PORT=3000
GATEWAY_PORT=4000
PRODUCT_PORT=4001
PRICING_PORT=4002
REGISTRY_URL=http://service-registry:3000
```
## Running the Application
### Prerequisites

- Docker
- Docker Compose
- Node.js (optional for development)

### Start the System
Run the following command in the project root:
```bash
docker-compose up --build
```
This will start all services:
- Service Registry
- API Gateway
- Product Service
- Pricing Service

## Testing the System
### Fetch Products
```
http://localhost:4000/api/products
```
Expected Response
```json
[
  { "id": 1, "name": "Laptop" },
  { "id": 2, "name": "Mobile" }
]
```
### Fetch Pricing
```
http://localhost:4000/api/pricing
```
Expected Response
```json
{
  "productId": 1,
  "price": 50000
}
```

## Scaling Services

Docker Compose allows scaling services dynamically.

Example:
```bash
docker-compose up --scale product-service=3
```
This launches 3 instances of Product Service.

The API Gateway uses round-robin load balancing to distribute requests across instances.

## Failover Handling
If one service instance fails:

1. It stops sending heartbeats
2. Service Registry removes it automatically
3. API Gateway routes traffic to remaining healthy instances

This ensures high availability and resilience.

## Technologies Used

- Node.js
- Express.js
- Docker
- Docker Compose
- REST APIs
- Microservices Architecture

## Key Concepts Demonstrated
- Service Discovery
- Service Registry Pattern
- API Gateway Pattern
- Health Monitoring
- Heartbeat Mechanism
- Load Balancing
- Containerized Microservices

### How to Stop the Application
```bash
docker-compose down
```