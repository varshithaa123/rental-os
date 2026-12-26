export type UserRole = 'landlord' | 'tenant'

export type ProfileSummary = {
  name: string | null
  email: string | null
}

export type PaymentRecord = {
  id: string
  amount: number
  due_date: string
  paid_at: string | null
}

export type MaintenanceTicket = {
  id: string
  description: string
  category: string
  urgency: string
  ai_advice: string | null
  status: string
  photo_url: string | null
  created_at?: string
}

export type InspectionRecord = {
  id: string
  type: 'move_in' | 'move_out' | string
  notes: string
  ai_report: string | null
  photo_url: string | null
  created_at: string
}

export type LeaseRecord = {
  id: string
  ai_summary: string | null
  red_flags: string | null
  created_at: string
}

export type LandlordUnit = {
  id: string
  label: string
  rent: number
  deposit: number | null
  invite_token: string
  tenant_id: string | null
  tenant: ProfileSummary | null
  payments: PaymentRecord[] | null
  maintenance_tickets: MaintenanceTicket[] | null
  inspections: InspectionRecord[] | null
  leases: LeaseRecord[] | null
}

export type TenantUnit = {
  id: string
  label: string
  rent: number
  deposit: number | null
  landlord: ProfileSummary | null
  payments: PaymentRecord[] | null
  maintenance_tickets: MaintenanceTicket[] | null
  leases: LeaseRecord[] | null
}

export type PassportEvent = {
  id: string
  weight: number
  reason?: string | null
  event_type?: string | null
  created_at: string
}
