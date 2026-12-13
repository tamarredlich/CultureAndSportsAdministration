export const ORGANIZATION_TYPES = ['NonProfit', 'LocalAuthority', 'Association', 'CulturalInstitution'] as const
export const DOMAINS = ['Culture', 'Sports', 'Museums', 'Libraries'] as const
export const REQUEST_STATUSES = ['Submitted', 'UnderReview', 'Approved', 'Rejected'] as const

export type OrganizationType = (typeof ORGANIZATION_TYPES)[number]
export type Domain = (typeof DOMAINS)[number]
export type RequestStatus = (typeof REQUEST_STATUSES)[number]

/** Every criterion is optional; a missing or null value means "any". */
export interface GrantSearchFilters {
  organizationType?: OrganizationType | null
  domain?: Domain | null
  status?: RequestStatus | null
  year?: number | null
}

export interface GrantRequest {
  id: number
  requestNumber: string
  organizationName: string
  organizationType: OrganizationType
  domain: Domain
  status: RequestStatus
  year: number
  requestedAmount: number
}

export interface SavedQuery {
  id: number
  name: string
  filters: GrantSearchFilters
  createdAt: string
}

export interface NaturalLanguageSearchResponse {
  filters: GrantSearchFilters
  results: GrantRequest[]
}

export interface CreateSavedQueryRequest {
  name: string
  filters: GrantSearchFilters
}
