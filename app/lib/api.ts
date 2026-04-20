import axios from 'axios'
import type {
  LeadCreateDto, LoginRequest, LoginResponse, RegisterRequest, Lead, LeadStats,
  Client, ClientCreateDto, ClientUpdateDto, ClientLoginRequest, ClientLoginResponse,
  ClientPortalProfile, Project, ProjectPortal, ProjectCreateDto, ProjectUpdateDto,
  ProjectMilestone, ProjectPayment, MilestoneCreateDto, MilestoneUpdateDto,
  PaymentCreateDto, PaymentUpdateDto,
} from './types'

const API_URL = '/api'

// Check if JWT token is expired by decoding the payload
function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return payload.exp * 1000 < Date.now()
  } catch {
    return true
  }
}

// --- Admin Axios instance ---
const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('authToken')
  if (token) {
    if (isTokenExpired(token)) {
      sessionStorage.removeItem('authToken')
      sessionStorage.removeItem('userData')
      window.location.href = '/admin'
      return Promise.reject(new Error('Token expired'))
    }
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem('authToken')
      sessionStorage.removeItem('userData')
      window.location.href = '/admin'
    }
    return Promise.reject(error)
  }
)

// --- Client Portal Axios instance (401 → /portal/login, not /admin) ---
const clientApi = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

clientApi.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('clientAuthToken')
  if (token) {
    if (isTokenExpired(token)) {
      sessionStorage.removeItem('clientAuthToken')
      sessionStorage.removeItem('clientData')
      window.location.href = '/portal/login'
      return Promise.reject(new Error('Token expired'))
    }
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

clientApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem('clientAuthToken')
      sessionStorage.removeItem('clientData')
      window.location.href = '/portal/login'
    }
    return Promise.reject(error)
  }
)

// Leads API
export const leadsApi = {
  create: async (data: LeadCreateDto) => {
    const response = await api.post('/leads', data)
    return response.data
  },

  getAll: async (): Promise<Lead[]> => {
    const response = await api.get('/leads')
    return response.data
  },

  getById: async (id: number): Promise<Lead> => {
    const response = await api.get(`/leads/${id}`)
    return response.data
  },

  update: async (id: number, data: Partial<Lead>) => {
    const response = await api.put(`/leads/${id}`, data)
    return response.data
  },

  delete: async (id: number) => {
    const response = await api.delete(`/leads/${id}`)
    return response.data
  },

  getStats: async (): Promise<LeadStats> => {
    const response = await api.get('/leads/stats')
    return response.data
  },
}

// Auth API
export const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },

  register: async (data: RegisterRequest): Promise<void> => {
    await api.post('/auth/register', data)
  },

  logout: () => {
    sessionStorage.removeItem('authToken')
    sessionStorage.removeItem('userData')
  },

  isAuthenticated: (): boolean => {
    const token = sessionStorage.getItem('authToken')
    if (!token) return false
    if (isTokenExpired(token)) {
      sessionStorage.removeItem('authToken')
      sessionStorage.removeItem('userData')
      return false
    }
    return true
  },
}

// Analytics API
export const analyticsApi = {
  trackPageView: async (pageUrl: string, referrerUrl: string) => {
    await api.post('/analytics/page-view', { pageUrl, referrerUrl })
  },

  trackPhoneClick: async (pageUrl: string) => {
    await api.post('/analytics/phone-click', { pageUrl })
  },

  trackEmailClick: async (pageUrl: string) => {
    await api.post('/analytics/email-click', { pageUrl })
  },
}

// ---- Client Auth API ----
export const clientAuthApi = {
  login: async (credentials: ClientLoginRequest): Promise<ClientLoginResponse> => {
    const response = await axios.post(`${API_URL}/clients/auth/login`, credentials)
    return response.data
  },

  setPassword: async (token: string, password: string): Promise<void> => {
    await axios.post(`${API_URL}/clients/auth/set-password`, { token, password })
  },

  getMe: async (): Promise<ClientPortalProfile> => {
    const response = await clientApi.get('/clients/auth/me')
    return response.data
  },

  logout: () => {
    sessionStorage.removeItem('clientAuthToken')
    sessionStorage.removeItem('clientData')
  },

  isAuthenticated: (): boolean => {
    const token = sessionStorage.getItem('clientAuthToken')
    if (!token) return false
    if (isTokenExpired(token)) {
      sessionStorage.removeItem('clientAuthToken')
      sessionStorage.removeItem('clientData')
      return false
    }
    return true
  },
}

// ---- Admin: Clients API ----
export const clientsApi = {
  getAll: async (): Promise<Client[]> => {
    const response = await api.get('/clients')
    return response.data
  },

  getById: async (id: number): Promise<Client> => {
    const response = await api.get(`/clients/${id}`)
    return response.data
  },

  create: async (data: ClientCreateDto): Promise<Client> => {
    const response = await api.post('/clients', data)
    return response.data
  },

  update: async (id: number, data: ClientUpdateDto): Promise<Client> => {
    const response = await api.put(`/clients/${id}`, data)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/clients/${id}`)
  },

  resendInvite: async (id: number): Promise<void> => {
    await api.post(`/clients/${id}/resend-invite`)
  },
}

// ---- Admin: Projects API ----
export const projectsApi = {
  getAll: async (): Promise<Project[]> => {
    const response = await api.get('/projects')
    return response.data
  },

  getById: async (id: number): Promise<Project> => {
    const response = await api.get(`/projects/${id}`)
    return response.data
  },

  create: async (data: ProjectCreateDto): Promise<Project> => {
    const response = await api.post('/projects', data)
    return response.data
  },

  update: async (id: number, data: ProjectUpdateDto): Promise<Project> => {
    const response = await api.put(`/projects/${id}`, data)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/projects/${id}`)
  },

  addMilestone: async (projectId: number, data: MilestoneCreateDto): Promise<ProjectMilestone> => {
    const response = await api.post(`/projects/${projectId}/milestones`, data)
    return response.data
  },

  updateMilestone: async (milestoneId: number, data: MilestoneUpdateDto): Promise<ProjectMilestone> => {
    const response = await api.put(`/milestones/${milestoneId}`, data)
    return response.data
  },

  deleteMilestone: async (milestoneId: number): Promise<void> => {
    await api.delete(`/milestones/${milestoneId}`)
  },

  createPayment: async (data: PaymentCreateDto): Promise<ProjectPayment> => {
    const response = await api.post('/payments', data)
    return response.data
  },

  updatePayment: async (paymentId: number, data: PaymentUpdateDto): Promise<ProjectPayment> => {
    const response = await api.put(`/payments/${paymentId}`, data)
    return response.data
  },

  deletePayment: async (paymentId: number): Promise<void> => {
    await api.delete(`/payments/${paymentId}`)
  },
}

// ---- Client Portal: Projects & Payments API ----
export const portalApi = {
  getProjects: async (): Promise<ProjectPortal[]> => {
    const response = await clientApi.get('/portal/projects')
    return response.data
  },

  getProject: async (id: number): Promise<ProjectPortal> => {
    const response = await clientApi.get(`/portal/projects/${id}`)
    return response.data
  },

  getPayments: async (): Promise<ProjectPayment[]> => {
    const response = await clientApi.get('/portal/payments')
    return response.data
  },

  getPayUrl: async (paymentId: number): Promise<string> => {
    const response = await clientApi.get(`/portal/payments/${paymentId}/pay-url`)
    return response.data.url
  },
}

export default api