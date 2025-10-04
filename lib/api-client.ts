// Cliente API para conectar con el backend Python
// Todas las funciones están listas para consumir endpoints REST

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

// Tipos para paginación
export interface PaginationParams {
  page: number
  pageSize: number
  search?: string
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}

// ============================================
// AUTENTICACIÓN
// ============================================

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  success: boolean
  token: string
  user: {
    id: string
    username: string
    name: string
    role: "admin" | "coordinator" | "auditor"
    email: string
  }
}

export async function login(credentials: LoginRequest): Promise<LoginResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  })

  if (!response.ok) {
    throw new Error("Error de autenticación")
  }

  return response.json()
}

export async function logout(): Promise<void> {
  const token = localStorage.getItem("token")
  await fetch(`${API_BASE_URL}/auth/logout`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
  localStorage.removeItem("token")
}

// ============================================
// USUARIOS
// ============================================

export interface User {
  id: string
  username: string
  name: string
  email: string
  role: "admin" | "coordinator" | "auditor"
  status: "active" | "inactive"
  createdAt: string
}

export interface CreateUserRequest {
  username: string
  name: string
  email: string
  password: string
  role: "admin" | "coordinator" | "auditor"
}

export interface UpdateUserRequest {
  name?: string
  email?: string
  role?: "admin" | "coordinator" | "auditor"
  status?: "active" | "inactive"
}

export async function getUsers(params: PaginationParams): Promise<PaginatedResponse<User>> {
  const token = localStorage.getItem("token")
  const queryParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    ...(params.search && { search: params.search }),
    ...(params.sortBy && { sortBy: params.sortBy }),
    ...(params.sortOrder && { sortOrder: params.sortOrder }),
  })

  const response = await fetch(`${API_BASE_URL}/users?${queryParams}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Error al obtener usuarios")
  return response.json()
}

export async function createUser(data: CreateUserRequest): Promise<User> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) throw new Error("Error al crear usuario")
  return response.json()
}

export async function updateUser(id: string, data: UpdateUserRequest): Promise<User> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) throw new Error("Error al actualizar usuario")
  return response.json()
}

export async function deleteUser(id: string): Promise<void> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Error al eliminar usuario")
}

// ============================================
// CONTRIBUYENTES
// ============================================

export interface Taxpayer {
  id: string
  ruc: string
  businessName: string
  tradeName: string
  address: string
  district: string
  province: string
  department: string
  phone: string
  email: string
  economicActivity: string
  taxRegime: "general" | "mype" | "special"
  status: "active" | "suspended" | "inactive"
  registrationDate: string
}

export interface CreateTaxpayerRequest {
  ruc: string
  businessName: string
  tradeName: string
  address: string
  district: string
  province: string
  department: string
  phone: string
  email: string
  economicActivity: string
  taxRegime: "general" | "mype" | "special"
}

export interface UpdateTaxpayerRequest {
  businessName?: string
  tradeName?: string
  address?: string
  district?: string
  province?: string
  department?: string
  phone?: string
  email?: string
  economicActivity?: string
  taxRegime?: "general" | "mype" | "special"
  status?: "active" | "suspended" | "inactive"
}

export async function getTaxpayers(params: PaginationParams): Promise<PaginatedResponse<Taxpayer>> {
  const token = localStorage.getItem("token")
  const queryParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    ...(params.search && { search: params.search }),
    ...(params.sortBy && { sortBy: params.sortBy }),
    ...(params.sortOrder && { sortOrder: params.sortOrder }),
  })

  const response = await fetch(`${API_BASE_URL}/taxpayers?${queryParams}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Error al obtener contribuyentes")
  return response.json()
}

export async function createTaxpayer(data: CreateTaxpayerRequest): Promise<Taxpayer> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/taxpayers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) throw new Error("Error al crear contribuyente")
  return response.json()
}

export async function updateTaxpayer(id: string, data: UpdateTaxpayerRequest): Promise<Taxpayer> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/taxpayers/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) throw new Error("Error al actualizar contribuyente")
  return response.json()
}

export async function deleteTaxpayer(id: string): Promise<void> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/taxpayers/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Error al eliminar contribuyente")
}

// ============================================
// DECLARACIONES
// ============================================

export interface Declaration {
  id: string
  taxpayerId: string
  taxpayerName: string
  period: string
  type: "monthly" | "annual"
  taxType: "IGV" | "Renta" | "Essalud"
  amount: number
  status: "pending" | "approved" | "rejected"
  submissionDate: string
  reviewedBy?: string
  reviewDate?: string
  observations?: string
}

export interface CreateDeclarationRequest {
  taxpayerId: string
  period: string
  type: "monthly" | "annual"
  taxType: "IGV" | "Renta" | "Essalud"
  amount: number
  observations?: string
}

export interface UpdateDeclarationRequest {
  status?: "pending" | "approved" | "rejected"
  observations?: string
}

export async function getDeclarations(params: PaginationParams): Promise<PaginatedResponse<Declaration>> {
  const token = localStorage.getItem("token")
  const queryParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    ...(params.search && { search: params.search }),
    ...(params.sortBy && { sortBy: params.sortBy }),
    ...(params.sortOrder && { sortOrder: params.sortOrder }),
  })

  const response = await fetch(`${API_BASE_URL}/declarations?${queryParams}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Error al obtener declaraciones")
  return response.json()
}

export async function createDeclaration(data: CreateDeclarationRequest): Promise<Declaration> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/declarations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) throw new Error("Error al crear declaración")
  return response.json()
}

export async function updateDeclaration(id: string, data: UpdateDeclarationRequest): Promise<Declaration> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/declarations/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) throw new Error("Error al actualizar declaración")
  return response.json()
}

// ============================================
// COBRANZA
// ============================================

export interface Debt {
  id: string
  taxpayerId: string
  taxpayerName: string
  concept: string
  amount: number
  dueDate: string
  status: "pending" | "notified" | "in_collection" | "paid"
  notificationsSent: number
  lastNotificationDate?: string
  paymentDate?: string
}

export interface CreateDebtRequest {
  taxpayerId: string
  concept: string
  amount: number
  dueDate: string
}

export interface UpdateDebtRequest {
  status?: "pending" | "notified" | "in_collection" | "paid"
  paymentDate?: string
}

export async function getDebts(params: PaginationParams): Promise<PaginatedResponse<Debt>> {
  const token = localStorage.getItem("token")
  const queryParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    ...(params.search && { search: params.search }),
    ...(params.sortBy && { sortBy: params.sortBy }),
    ...(params.sortOrder && { sortOrder: params.sortOrder }),
  })

  const response = await fetch(`${API_BASE_URL}/debts?${queryParams}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Error al obtener deudas")
  return response.json()
}

export async function createDebt(data: CreateDebtRequest): Promise<Debt> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/debts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) throw new Error("Error al crear deuda")
  return response.json()
}

export async function updateDebt(id: string, data: UpdateDebtRequest): Promise<Debt> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/debts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) throw new Error("Error al actualizar deuda")
  return response.json()
}

export async function sendNotification(debtId: string): Promise<void> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/debts/${debtId}/notify`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Error al enviar notificación")
}

// ============================================
// EXPEDIENTES
// ============================================

export interface CaseFile {
  id: string
  caseNumber: string
  taxpayerId: string
  taxpayerName: string
  type: "audit" | "complaint" | "appeal" | "consultation"
  subject: string
  description: string
  status: "open" | "in_progress" | "resolved" | "closed"
  priority: "low" | "medium" | "high"
  assignedTo?: string
  createdDate: string
  closedDate?: string
}

export interface CreateCaseFileRequest {
  taxpayerId: string
  type: "audit" | "complaint" | "appeal" | "consultation"
  subject: string
  description: string
  priority: "low" | "medium" | "high"
  assignedTo?: string
}

export interface UpdateCaseFileRequest {
  status?: "open" | "in_progress" | "resolved" | "closed"
  priority?: "low" | "medium" | "high"
  assignedTo?: string
  description?: string
}

export async function getCaseFiles(params: PaginationParams): Promise<PaginatedResponse<CaseFile>> {
  const token = localStorage.getItem("token")
  const queryParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    ...(params.search && { search: params.search }),
    ...(params.sortBy && { sortBy: params.sortBy }),
    ...(params.sortOrder && { sortOrder: params.sortOrder }),
  })

  const response = await fetch(`${API_BASE_URL}/cases?${queryParams}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Error al obtener expedientes")
  return response.json()
}

export async function createCaseFile(data: CreateCaseFileRequest): Promise<CaseFile> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/cases`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) throw new Error("Error al crear expediente")
  return response.json()
}

export async function updateCaseFile(id: string, data: UpdateCaseFileRequest): Promise<CaseFile> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/cases/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) throw new Error("Error al actualizar expediente")
  return response.json()
}

// ============================================
// REPORTES Y ESTADÍSTICAS
// ============================================

export interface DashboardStats {
  totalTaxpayers: number
  activeTaxpayers: number
  pendingDeclarations: number
  totalDebts: number
  collectionRate: number
  openCases: number
}

export interface ReportData {
  labels: string[]
  datasets: {
    label: string
    data: number[]
  }[]
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/stats/dashboard`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Error al obtener estadísticas")
  return response.json()
}

export async function getDeclarationsReport(startDate: string, endDate: string): Promise<ReportData> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/reports/declarations?startDate=${startDate}&endDate=${endDate}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Error al obtener reporte")
  return response.json()
}

export async function getCollectionReport(startDate: string, endDate: string): Promise<ReportData> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/reports/collection?startDate=${startDate}&endDate=${endDate}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Error al obtener reporte")
  return response.json()
}

// ============================================
// PREDICCIÓN ML - SOBRECARGA LABORAL
// ============================================

export interface WorkloadPrediction {
  userId: string
  userName: string
  currentLoad: number
  predictedLoad: number
  overloadRisk: "low" | "medium" | "high"
  recommendedActions: string[]
  tasksCount: number
  avgCompletionTime: number
}

export async function getWorkloadPredictions(): Promise<WorkloadPrediction[]> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/ml/workload-prediction`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Error al obtener predicciones")
  return response.json()
}

export async function redistributeTasks(fromUserId: string, toUserId: string, taskIds: string[]): Promise<void> {
  const token = localStorage.getItem("token")
  const response = await fetch(`${API_BASE_URL}/ml/redistribute-tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ fromUserId, toUserId, taskIds }),
  })

  if (!response.ok) throw new Error("Error al redistribuir tareas")
}
