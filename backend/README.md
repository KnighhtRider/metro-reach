# Delhi Metro Advertising Platform

## Production-Ready Technical & Product Documentation

---

## 1. Product Overview

### Purpose

The Delhi Metro Advertising Platform is a centralized system designed to:

* Showcase advertising inventory across Delhi Metro stations
* Allow advertisers to discover, compare, and request ad placements
* Enable internal teams to manage stations, inventory, pricing, and leads
* Scale for high traffic, large datasets, and future feature expansion

This platform is **not educational** and is intended for **real-world production use**.

---

## 2. User Roles & Permissions

### Public User (Advertiser)

* View stations and ad inventory
* Apply filters and search
* View pricing (read-only)
* Submit lead / quote requests

### Sales Admin

* View and manage leads
* Update lead status
* View inventory and pricing

### System Admin

* Full system access
* Manage stations, inventory, pricing
* Manage admin users
* System configuration

> Role-Based Access Control (RBAC) is mandatory

---

## 3. Non-Functional Requirements

### Performance

* Average API response < 300ms for read APIs
* Pagination on all list endpoints
* Indexed database queries

### Scalability

* Stateless APIs
* Horizontal scaling ready
* Modular and domain-driven architecture

### Security

* JWT-based authentication
* Protected admin routes
* Input validation across APIs
* CORS configuration

### Reliability

* Centralized error handling
* Graceful server shutdown
* Health check endpoint

---

## 4. High-Level System Architecture

```
Client (Web / Mobile)
        ↓
Express API Layer
        ↓
Middleware Layer (Auth, Validation, Errors)
        ↓
Domain Modules (Business Logic)
        ↓
MongoDB (Mongoose ODM)
```

### Architecture Principles

* Separation of concerns
* Thin controllers, fat services
* Domain-driven modules
* Reusable utilities

---

## 5. Backend Project Structure

```
src/
├── server.js
├── app.js
│
├── config/
│   ├── db.js
│   ├── env.js
│   └── cors.js
│
├── modules/
│   ├── auth/
│   ├── stations/
│   ├── inventory/
│   ├── pricing/
│   ├── leads/
│   └── admins/
│
├── middlewares/
│   ├── auth.middleware.js
│   ├── role.middleware.js
│   ├── error.middleware.js
│   └── validate.middleware.js
│
├── utils/
│   ├── logger.js
│   ├── response.js
│   └── constants.js
│
├── routes.js
└── docs/
```

---

## 6. Database Design

### Station Schema

* name
* code
* lines []
* footfallPerDay
* isInterchange
* popularityScore
* audiences []
* location
* active

### Ad Inventory Schema

* stationId (reference)
* format
* size
* totalUnits
* availableUnits
* pricingType (daily/monthly)
* visibilityScore

### Pricing Schema

* inventoryId
* basePrice
* discounts
* duration

### Lead Schema

* name
* company
* email
* phone
* stationId
* inventoryId
* status (new/contacted/closed)
* assignedTo

### Admin User Schema

* name
* email
* password
* role
* active

### Required Indexes

* stationId
* format
* footfallPerDay
* audiences
* price
* status

---

## 7. API Design Standards

### Public APIs

```
GET  /api/stations
GET  /api/stations/:id
GET  /api/inventory
GET  /api/pricing/:inventoryId
POST /api/leads
```

### Admin APIs

```
POST /api/admin/login
POST /api/stations
PUT  /api/stations/:id
POST /api/inventory
PUT  /api/inventory/:id
GET  /api/leads
```

### API Rules

* Consistent response format
* Proper HTTP status codes
* Pagination required for list endpoints

---

## 8. Filtering & Search Strategy

Filtering is implemented using **MongoDB aggregation pipelines**.

### Supported Filters

* Metro line
* Audience type
* Ad format
* Footfall range
* Price range
* Interchange stations

### Example Query

```
/api/inventory?line=Yellow&audience=Business&format=Digital&minFootfall=200000
```

---

## 9. Environment Configuration

```
PORT=5000
NODE_ENV=production
MONGO_URI=
JWT_SECRET=
CORS_ORIGIN=
```

* Use `.env.example`
* Never commit secrets

---

## 10. Error Handling & Logging

### Error Handling

* Central error middleware
* Custom error classes
* No internal error leakage

### Logging

* Request logs
* Error logs
* Admin activity logs (future)

---

## 11. Security Considerations

### Mandatory

* bcrypt password hashing
* JWT expiration
* RBAC authorization
* Input validation
* CORS restrictions

### Future Enhancements

* Rate limiting
* Audit logs
* IP blocking

---

## 12. Deployment Documentation

### Minimum Requirements

* Node.js (LTS)
* MongoDB (Production-ready cluster)
* Environment variables configured

### Future Ready

* PM2
* Docker
* Load balancer support

---

## 13. Development Roadmap

1. Finalize documentation
2. Create ER diagrams
3. Freeze API contracts
4. Backend scaffolding
5. Implement authentication & RBAC
6. Stations → Inventory → Pricing → Leads modules

---

## 14. API Documentation (v1)

### Base URL

```
https://<your-domain>/api
```

---

## 🔐 Authentication APIs

### Admin Login

**POST** `/admin/login`

Authenticate System Admin or Sales Admin.

**Request Body**

```json
{
  "email": "admin@metro.com",
  "password": "Admin@123"
}
```

**Success Response (200)**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "JWT_TOKEN",
    "admin": {
      "id": "ADMIN_ID",
      "name": "System Admin",
      "email": "admin@metro.com",
      "role": "SYSTEM_ADMIN"
    }
  }
}
```

**Error Responses**

* `401` Invalid credentials

---

## 🏥 Health Check API

### Health Check

**GET** `/health`

Used for uptime monitoring.

**Response (200)**

```json
{
  "status": "OK",
  "uptime": 124.3,
  "timestamp": "2026-02-01T10:30:00Z"
}
```

---

## 🚉 Stations APIs

### List Stations (Public)

**GET** `/stations`

**Query Parameters**

| Param         | Type    | Description        |
| ------------- | ------- | ------------------ |
| page          | number  | Page number        |
| limit         | number  | Records per page   |
| line          | string  | Metro line filter  |
| audience      | string  | Audience type      |
| isInterchange | boolean | Interchange filter |

**Example**

```
/stations?page=1&limit=10&line=Yellow
```

**Response (200)**

```json
{
  "success": true,
  "data": {
    "data": [
      {
        "_id": "STATION_ID",
        "name": "Rajiv Chowk",
        "code": "RC",
        "lines": ["Blue", "Yellow"],
        "footfallPerDay": 350000,
        "isInterchange": true,
        "popularityScore": 95
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 24
    }
  }
}
```

---

### Get Station by ID (Public)

**GET** `/stations/:id`

**Response (200)**

```json
{
  "success": true,
  "data": {
    "_id": "STATION_ID",
    "name": "Rajiv Chowk",
    "code": "RC",
    "lines": ["Blue", "Yellow"],
    "footfallPerDay": 350000,
    "isInterchange": true,
    "popularityScore": 95,
    "audiences": ["Business", "Students"],
    "location": { "lat": 28.6328, "lng": 77.2197 }
  }
}
```

---

### Create Station (Admin)

**POST** `/stations`
🔐 SYSTEM_ADMIN

**Headers**

```
Authorization: Bearer JWT_TOKEN
```

**Request Body**

```json
{
  "name": "Rajiv Chowk",
  "code": "RC",
  "lines": ["Blue", "Yellow"],
  "footfallPerDay": 350000,
  "isInterchange": true,
  "popularityScore": 95,
  "audiences": ["Business", "Students"],
  "location": { "lat": 28.6328, "lng": 77.2197 }
}
```

**Response (201)**

```json
{
  "success": true,
  "message": "Station created successfully",
  "data": { "id": "STATION_ID" }
}
```

---

### Update Station (Admin)

**PUT** `/stations/:id`
🔐 SYSTEM_ADMIN

---

## 📦 Inventory APIs

### List Inventory (Public)

**GET** `/inventory`

**Query Parameters**

| Param       | Description     |
| ----------- | --------------- |
| format      | Ad format       |
| pricingType | DAILY / MONTHLY |
| stationId   | Station filter  |
| page        | Pagination      |
| limit       | Pagination      |

**Response (200)**

```json
{
  "success": true,
  "data": {
    "data": [
      {
        "_id": "INVENTORY_ID",
        "stationId": "STATION_ID",
        "format": "Digital Screen",
        "size": "10x3 ft",
        "availableUnits": 5,
        "pricingType": "MONTHLY",
        "visibilityScore": 88
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 40
    }
  }
}
```

---

### Get Inventory by ID (Public)

**GET** `/inventory/:id`

---

### Create Inventory (Admin)

**POST** `/inventory`
🔐 SYSTEM_ADMIN

**Request Body**

```json
{
  "stationId": "STATION_ID",
  "format": "Digital Screen",
  "size": "10x3 ft",
  "totalUnits": 12,
  "availableUnits": 5,
  "pricingType": "MONTHLY",
  "visibilityScore": 88
}
```

---

### Update Inventory (Admin)

**PUT** `/inventory/:id`
🔐 SYSTEM_ADMIN

---

## 💰 Pricing APIs

### List Pricing (Public)

**GET** `/pricing`

**Filters**

| Param       | Description        |
| ----------- | ------------------ |
| inventoryId | Inventory filter   |
| minPrice    | Minimum base price |
| maxPrice    | Maximum base price |

---

### Pricing by Inventory (Public)

**GET** `/pricing/inventory/:inventoryId`

---

### Create Pricing (Admin)

**POST** `/pricing`
🔐 SYSTEM_ADMIN

**Request Body**

```json
{
  "inventoryId": "INVENTORY_ID",
  "basePrice": 250000,
  "duration": 30,
  "discounts": 10
}
```

---

### Update Pricing (Admin)

**PUT** `/pricing/:id`
🔐 SYSTEM_ADMIN

---

## 🧲 Leads APIs

### Create Lead (Public)

**POST** `/leads`

**Request Body**

```json
{
  "name": "Rohit Sharma",
  "company": "BrandX",
  "email": "rohit@brandx.com",
  "phone": "9999999999",
  "stationId": "STATION_ID",
  "inventoryId": "INVENTORY_ID",
  "pricingId": "PRICING_ID"
}
```

---

### List Leads (Admin / Sales)

**GET** `/leads`
🔐 SYSTEM_ADMIN, SALES_ADMIN

**Filters**

| Param      | Description              |
| ---------- | ------------------------ |
| status     | NEW / CONTACTED / CLOSED |
| assignedTo | Admin ID                 |
| page       | Pagination               |
| limit      | Pagination               |

---

### Get Lead by ID (Admin / Sales)

**GET** `/leads/:id`
🔐 SYSTEM_ADMIN, SALES_ADMIN

---

### Update Lead (Admin / Sales)

**PUT** `/leads/:id`

**Request Body**

```json
{
  "status": "CONTACTED",
  "assignedTo": "ADMIN_ID",
  "notes": "Client interested in long-term plan"
}
```

---

## 🔒 Authorization Summary

| Role         | Access                                    |
| ------------ | ----------------------------------------- |
| Public       | Stations, Inventory, Pricing, Create Lead |
| Sales Admin  | View & update leads                       |
| System Admin | Full access                               |

---

## 📌 Standard API Response Format

```json
{
  "success": true,
  "message": "Optional message",
  "data": {}
}
```

---

**Document Status:** Production Ready
