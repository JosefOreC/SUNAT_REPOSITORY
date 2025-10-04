# Contrato de API - Backend Python

Este documento define el contrato completo que el backend Python debe implementar.

## Configuración Base

- **Base URL**: `http://localhost:8000/api`
- **Autenticación**: JWT Bearer Token en header `Authorization: Bearer <token>`
- **Content-Type**: `application/json`

## Paginación Estándar

Todos los endpoints que retornan listas deben soportar estos query parameters:

\`\`\`
GET /api/{resource}?page=1&pageSize=10&search=texto&sortBy=campo&sortOrder=asc
\`\`\`

**Response Format:**
\`\`\`json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "totalItems": 100,
    "totalPages": 10
  }
}
\`\`\`

---

## 1. AUTENTICACIÓN

### POST /api/auth/login
**Request:**
\`\`\`json
{
  "username": "admin",
  "password": "admin123"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "username": "admin",
    "name": "Administrador",
    "role": "admin",
    "email": "admin@sunat.gob.pe"
  }
}
\`\`\`

**Response (401):**
\`\`\`json
{
  "error": "Credenciales inválidas"
}
\`\`\`

### POST /api/auth/logout
**Headers:** `Authorization: Bearer <token>`

**Response (200):**
\`\`\`json
{
  "success": true
}
\`\`\`

---

## 2. USUARIOS

### GET /api/users
**Query Params:** page, pageSize, search, sortBy, sortOrder

**Response (200):**
\`\`\`json
{
  "data": [
    {
      "id": "uuid",
      "username": "jdoe",
      "name": "John Doe",
      "email": "jdoe@sunat.gob.pe",
      "role": "coordinator",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "totalItems": 25,
    "totalPages": 3
  }
}
\`\`\`

### POST /api/users
**Request:**
\`\`\`json
{
  "username": "jdoe",
  "name": "John Doe",
  "email": "jdoe@sunat.gob.pe",
  "password": "securepass123",
  "role": "coordinator"
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "id": "uuid",
  "username": "jdoe",
  "name": "John Doe",
  "email": "jdoe@sunat.gob.pe",
  "role": "coordinator",
  "status": "active",
  "createdAt": "2024-01-15T10:30:00Z"
}
\`\`\`

### PUT /api/users/{id}
**Request:**
\`\`\`json
{
  "name": "John Updated",
  "email": "jupdated@sunat.gob.pe",
  "role": "admin",
  "status": "inactive"
}
\`\`\`

**Response (200):** Mismo formato que POST

### DELETE /api/users/{id}
**Response (204):** No content

---

## 3. CONTRIBUYENTES

### GET /api/taxpayers
**Query Params:** page, pageSize, search, sortBy, sortOrder

**Response (200):**
\`\`\`json
{
  "data": [
    {
      "id": "uuid",
      "ruc": "20123456789",
      "businessName": "Empresa SAC",
      "tradeName": "Mi Empresa",
      "address": "Av. Principal 123",
      "district": "Huancayo",
      "province": "Huancayo",
      "department": "Junín",
      "phone": "064-123456",
      "email": "contacto@empresa.com",
      "economicActivity": "Comercio al por menor",
      "taxRegime": "general",
      "status": "active",
      "registrationDate": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {...}
}
\`\`\`

### POST /api/taxpayers
**Request:**
\`\`\`json
{
  "ruc": "20123456789",
  "businessName": "Empresa SAC",
  "tradeName": "Mi Empresa",
  "address": "Av. Principal 123",
  "district": "Huancayo",
  "province": "Huancayo",
  "department": "Junín",
  "phone": "064-123456",
  "email": "contacto@empresa.com",
  "economicActivity": "Comercio al por menor",
  "taxRegime": "general"
}
\`\`\`

**Response (201):** Mismo formato que GET

### PUT /api/taxpayers/{id}
**Request:** Campos opcionales del POST

**Response (200):** Mismo formato que GET

### DELETE /api/taxpayers/{id}
**Response (204):** No content

---

## 4. DECLARACIONES

### GET /api/declarations
**Query Params:** page, pageSize, search, sortBy, sortOrder

**Response (200):**
\`\`\`json
{
  "data": [
    {
      "id": "uuid",
      "taxpayerId": "uuid",
      "taxpayerName": "Empresa SAC",
      "period": "2024-01",
      "type": "monthly",
      "taxType": "IGV",
      "amount": 5000.00,
      "status": "pending",
      "submissionDate": "2024-01-15T10:30:00Z",
      "reviewedBy": null,
      "reviewDate": null,
      "observations": null
    }
  ],
  "pagination": {...}
}
\`\`\`

### POST /api/declarations
**Request:**
\`\`\`json
{
  "taxpayerId": "uuid",
  "period": "2024-01",
  "type": "monthly",
  "taxType": "IGV",
  "amount": 5000.00,
  "observations": "Declaración mensual"
}
\`\`\`

**Response (201):** Mismo formato que GET

### PUT /api/declarations/{id}
**Request:**
\`\`\`json
{
  "status": "approved",
  "observations": "Aprobado sin observaciones"
}
\`\`\`

**Response (200):** Mismo formato que GET

---

## 5. COBRANZA

### GET /api/debts
**Query Params:** page, pageSize, search, sortBy, sortOrder

**Response (200):**
\`\`\`json
{
  "data": [
    {
      "id": "uuid",
      "taxpayerId": "uuid",
      "taxpayerName": "Empresa SAC",
      "concept": "IGV Enero 2024",
      "amount": 5000.00,
      "dueDate": "2024-02-15",
      "status": "pending",
      "notificationsSent": 0,
      "lastNotificationDate": null,
      "paymentDate": null
    }
  ],
  "pagination": {...}
}
\`\`\`

### POST /api/debts
**Request:**
\`\`\`json
{
  "taxpayerId": "uuid",
  "concept": "IGV Enero 2024",
  "amount": 5000.00,
  "dueDate": "2024-02-15"
}
\`\`\`

**Response (201):** Mismo formato que GET

### PUT /api/debts/{id}
**Request:**
\`\`\`json
{
  "status": "paid",
  "paymentDate": "2024-02-10"
}
\`\`\`

**Response (200):** Mismo formato que GET

### POST /api/debts/{id}/notify
**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Notificación enviada correctamente"
}
\`\`\`

---

## 6. EXPEDIENTES

### GET /api/cases
**Query Params:** page, pageSize, search, sortBy, sortOrder

**Response (200):**
\`\`\`json
{
  "data": [
    {
      "id": "uuid",
      "caseNumber": "EXP-2024-001",
      "taxpayerId": "uuid",
      "taxpayerName": "Empresa SAC",
      "type": "audit",
      "subject": "Auditoría fiscal 2023",
      "description": "Revisión de declaraciones...",
      "status": "in_progress",
      "priority": "high",
      "assignedTo": "Juan Pérez",
      "createdDate": "2024-01-15T10:30:00Z",
      "closedDate": null
    }
  ],
  "pagination": {...}
}
\`\`\`

### POST /api/cases
**Request:**
\`\`\`json
{
  "taxpayerId": "uuid",
  "type": "audit",
  "subject": "Auditoría fiscal 2023",
  "description": "Revisión de declaraciones...",
  "priority": "high",
  "assignedTo": "Juan Pérez"
}
\`\`\`

**Response (201):** Mismo formato que GET

### PUT /api/cases/{id}
**Request:**
\`\`\`json
{
  "status": "resolved",
  "priority": "medium",
  "description": "Actualización..."
}
\`\`\`

**Response (200):** Mismo formato que GET

---

## 7. ESTADÍSTICAS Y REPORTES

### GET /api/stats/dashboard
**Response (200):**
\`\`\`json
{
  "totalTaxpayers": 1250,
  "activeTaxpayers": 1180,
  "pendingDeclarations": 45,
  "totalDebts": 125000.00,
  "collectionRate": 87.5,
  "openCases": 23
}
\`\`\`

### GET /api/reports/declarations
**Query Params:** startDate, endDate

**Response (200):**
\`\`\`json
{
  "labels": ["Enero", "Febrero", "Marzo"],
  "datasets": [
    {
      "label": "Declaraciones Aprobadas",
      "data": [120, 135, 150]
    },
    {
      "label": "Declaraciones Pendientes",
      "data": [15, 12, 10]
    }
  ]
}
\`\`\`

### GET /api/reports/collection
**Query Params:** startDate, endDate

**Response (200):**
\`\`\`json
{
  "labels": ["Enero", "Febrero", "Marzo"],
  "datasets": [
    {
      "label": "Recaudado",
      "data": [500000, 550000, 600000]
    },
    {
      "label": "Pendiente",
      "data": [50000, 45000, 40000]
    }
  ]
}
\`\`\`

---

## 8. PREDICCIÓN ML - SOBRECARGA LABORAL

### GET /api/ml/workload-prediction
**Response (200):**
\`\`\`json
[
  {
    "userId": "uuid",
    "userName": "Juan Pérez",
    "currentLoad": 85,
    "predictedLoad": 95,
    "overloadRisk": "high",
    "recommendedActions": [
      "Redistribuir 3 expedientes",
      "Posponer tareas no urgentes"
    ],
    "tasksCount": 15,
    "avgCompletionTime": 2.5
  }
]
\`\`\`

### POST /api/ml/redistribute-tasks
**Request:**
\`\`\`json
{
  "fromUserId": "uuid",
  "toUserId": "uuid",
  "taskIds": ["task-uuid-1", "task-uuid-2"]
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Tareas redistribuidas correctamente"
}
\`\`\`

---

## Códigos de Error Estándar

- **400**: Bad Request - Datos inválidos
- **401**: Unauthorized - Token inválido o expirado
- **403**: Forbidden - Sin permisos
- **404**: Not Found - Recurso no encontrado
- **500**: Internal Server Error - Error del servidor

**Formato de Error:**
\`\`\`json
{
  "error": "Mensaje descriptivo del error",
  "code": "ERROR_CODE",
  "details": {}
}
\`\`\`
