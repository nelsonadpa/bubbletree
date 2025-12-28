/**
 * SITI System Type Definitions
 * Based on the 2025 Glossary: Registrations, Registries, Scopes, Assertions, Credentials
 */

export type InteractionVerb = 'REQUEST' | 'PAY' | 'PRESENT' | 'RECEIVE' | 'OBTAIN'
export type InteractionType = 'physical_inspection' | 'digital' | 'hybrid' | 'payment'
export type SessionStatus = 'in_progress' | 'completed' | 'abandoned'
export type CredentialStatus = 'active' | 'expired' | 'revoked'

export interface Registration {
  id: string
  title: string
  description: string
  nature: string
  jurisdictionsFlow: JurisdictionBlock[]
  createdAt?: Date
  updatedAt?: Date
}

export interface Registry {
  id: string
  authority: string
  unit: string
  logoUrl?: string
  contactEmail?: string
  contactPhone?: string
  address?: string
  latitude?: number
  longitude?: number
  workingHours?: WorkingHours
  createdAt?: Date
  updatedAt?: Date
}

export interface WorkingHours {
  monday?: DaySchedule
  tuesday?: DaySchedule
  wednesday?: DaySchedule
  thursday?: DaySchedule
  friday?: DaySchedule
  saturday?: DaySchedule
  sunday?: DaySchedule
}

export interface DaySchedule {
  open: string // HH:MM format
  close: string // HH:MM format
  closed?: boolean
}

export interface JurisdictionBlock {
  id: string
  registrationId: string
  registry: Registry
  blockOrder: number
  interactions: Interaction[]
  outputCredential?: OutputCredential
  createdAt?: Date
  updatedAt?: Date
}

export interface Interaction {
  id: string
  jurisdictionBlockId: string
  stepOrder: number
  verb: InteractionVerb
  title: string
  description: string
  interactionType: InteractionType
  targetAttributes: string[]
  requirements: string[]
  cost?: Cost
  estimatedDurationMinutes?: number
  officialInCharge?: Official
  location?: Location
  createdAt?: Date
  updatedAt?: Date
}

export interface Cost {
  formula: string
  currency: string
  calculatedAmount?: number
}

export interface Official {
  id: string
  name: string
  role: string
  photoUrl?: string
  email?: string
  phone?: string
  isActive: boolean
}

export interface Location {
  latitude: number
  longitude: number
  address: string
}

export interface OutputCredential {
  name: string
  validityDays: number
}

export interface Credential {
  id: string
  userId: string
  jurisdictionBlockId: string
  credentialName: string
  credentialData: Record<string, any>
  issuedAt: Date
  expiresAt?: Date
  status: CredentialStatus
}

export interface UserSession {
  id: string
  userId: string
  registrationId: string
  currentBlockId?: string
  currentStepId?: string
  scopeData?: Record<string, any>
  status: SessionStatus
  createdAt: Date
  updatedAt: Date
}

export interface Attribute {
  id: string
  name: string
  displayName: string
  dataType: 'text' | 'number' | 'date' | 'file' | 'boolean'
  validationRules?: Record<string, any>
}

// UI Component Props Types

export interface ProcedureTimelineProps {
  blocks: JurisdictionBlock[]
  currentBlockId?: string
  currentStepId?: string
}

export interface StepDetailCardProps {
  interaction: Interaction
  blockInfo: {
    registry: Registry
    outputCredential?: OutputCredential
  }
}

export interface AuthorityWidgetProps {
  registry: Registry
  official?: Official
  location?: Location
}

export interface ScopeDeterminatorProps {
  onScopeComplete: (scope: Record<string, any>) => void
}
