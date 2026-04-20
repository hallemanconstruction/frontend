export interface Lead {
  leadId: number
  fullName: string
  email: string
  phone: string
  preferredContactMethod: string
  projectType: string
  location: string
  budgetRange: string
  timeline: string
  projectDescription: string
  status: string
  priority: string
  estimatedCostLow?: number
  estimatedCostHigh?: number
  createdAt: string
  lastContactedAt?: string
  contractorNotes?: string
}

export interface LeadCreateDto {
  fullName: string
  email: string
  phone: string
  preferredContactMethod: string
  projectType: string
  otherProjectDescription?: string
  location: string
  otherLocation?: string
  budgetRange: string
  timeline: string
  projectDescription: string
  propertyType?: string
  referralSource?: string
  pageSource?: string
  estimatedCostLow?: number
  estimatedCostHigh?: number
}

export interface LeadStats {
  totalLeads: number
  newLeads: number
  contactedLeads: number
  quotedLeads: number
  wonLeads: number
  lostLeads: number
  conversionRate: number
  totalRevenue: number
  averageLeadValue: number
}

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  token: string
  username: string
  fullName: string
  email: string
  role: string
}

export interface RegisterRequest {
  username: string
  email: string
  fullName: string
  password: string
  role?: string
}

// ---- Client Portal Types ----

export interface Client {
  clientId: number
  fullName: string
  email: string
  phone?: string
  isActive: boolean
  portalNotes?: string
  createdAt: string
  lastLoginAt?: string
  projectCount: number
}

export interface ClientCreateDto {
  fullName: string
  email: string
  phone?: string
  portalNotes?: string
}

export interface ClientUpdateDto {
  fullName?: string
  phone?: string
  portalNotes?: string
  isActive?: boolean
}

export interface ClientLoginRequest {
  email: string
  password: string
}

export interface ClientLoginResponse {
  token: string
  clientId: number
  fullName: string
  email: string
}

export interface ClientPortalProfile {
  clientId: number
  fullName: string
  email: string
  phone?: string
}

export interface ProjectMilestone {
  milestoneId: number
  title: string
  description?: string
  isCompleted: boolean
  dueDate?: string
  completedAt?: string
  sortOrder: number
}

export interface ProjectPayment {
  paymentId: number
  projectId: number
  paymentType: string
  description?: string
  amount: number
  status: string
  stripeHostedInvoiceUrl?: string
  stripeInvoicePdfUrl?: string
  dueDate?: string
  paidAt?: string
  createdAt: string
}

export interface Project {
  projectId: number
  clientId: number
  clientName: string
  leadId?: number
  projectName: string
  projectType?: string
  description?: string
  address?: string
  status: string
  contractAmount?: number
  totalPaid: number
  startDate?: string
  estimatedCompletionDate?: string
  actualCompletionDate?: string
  internalNotes?: string
  createdAt: string
  lastModifiedAt: string
  milestones: ProjectMilestone[]
  payments: ProjectPayment[]
}

export interface ProjectPortal {
  projectId: number
  projectName: string
  projectType?: string
  description?: string
  address?: string
  status: string
  contractAmount?: number
  totalPaid: number
  startDate?: string
  estimatedCompletionDate?: string
  actualCompletionDate?: string
  createdAt: string
  milestones: ProjectMilestone[]
  payments: ProjectPayment[]
}

export interface ProjectCreateDto {
  clientId: number
  leadId?: number
  projectName: string
  projectType?: string
  description?: string
  address?: string
  contractAmount?: number
  startDate?: string
  estimatedCompletionDate?: string
  internalNotes?: string
}

export interface ProjectUpdateDto {
  projectName?: string
  projectType?: string
  description?: string
  address?: string
  status?: string
  contractAmount?: number
  startDate?: string
  estimatedCompletionDate?: string
  actualCompletionDate?: string
  internalNotes?: string
}

export interface MilestoneCreateDto {
  title: string
  description?: string
  dueDate?: string
  sortOrder?: number
}

export interface MilestoneUpdateDto {
  title?: string
  description?: string
  isCompleted?: boolean
  dueDate?: string
  sortOrder?: number
}

export interface PaymentCreateDto {
  projectId: number
  paymentType: string
  description?: string
  amount: number
  dueDate?: string
  sendStripeInvoice: boolean
}

export interface PaymentUpdateDto {
  status?: string
  description?: string
  dueDate?: string
}