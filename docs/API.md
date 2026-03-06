# InfraWatch AI — API Documentation

## Base URL
```
http://localhost:3001/api
```

## Authentication
All protected routes require `Authorization: Bearer <JWT>` header.

---

## Auth Endpoints

### POST /auth/register
```json
{ "name": "Jane Smith", "email": "jane@city.gov", "password": "secure123", "role": "Citizen" }
```

### POST /auth/login
```json
{ "email": "admin@city.gov", "password": "admin123" }
```
**Response:** `{ "token": "eyJ...", "user": { "id", "name", "email", "role" } }`

### GET /auth/me *(protected)*

---

## Asset Endpoints

### GET /assets?type=Road&condition=Critical&zone=A1
### POST /assets *(Admin only)*
```json
{ "name": "Main St Bridge", "type": "Bridge", "lat": 40.7128, "lng": -74.006,
  "zone": "A1", "condition": "Critical", "lastMaintenance": "2023-06-12",
  "department": "Infrastructure", "age": 45 }
```
### PATCH /assets/:id *(Admin/Officer)*
### DELETE /assets/:id *(Admin only)*
### GET /assets/stats

---

## Issue Endpoints

### GET /issues?status=Open&severity=Critical
### POST /issues *(multipart/form-data)*
Fields: `type`, `description`, `lat`, `lng`, `severity`, `department`, `image` (file)

### PATCH /issues/:id/status *(Admin/Officer)*
```json
{ "status": "In Progress" }
```

---

## AI Endpoints

### POST /ai/analyze *(multipart/form-data)*
Upload `image` file → returns damage analysis

### POST /ai/predict/:assetId
Returns failure probability + suggested maintenance date

---

## Alert Endpoints

### GET /alerts
### PATCH /alerts/:id/read
### PATCH /alerts/read-all

---

## Report Endpoints

### GET /reports/health
### GET /reports/issues
