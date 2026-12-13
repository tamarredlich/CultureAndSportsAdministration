import type { Domain, GrantSearchFilters, OrganizationType, RequestStatus } from '../types/grants'

export const ORGANIZATION_TYPE_LABELS: Record<OrganizationType, string> = {
  NonProfit: 'עמותה',
  LocalAuthority: 'רשות מקומית',
  Association: 'אגודה',
  CulturalInstitution: 'מוסד תרבות',
}

export const DOMAIN_LABELS: Record<Domain, string> = {
  Culture: 'תרבות',
  Sports: 'ספורט',
  Museums: 'מוזיאונים',
  Libraries: 'ספריות',
}

export const STATUS_LABELS: Record<RequestStatus, string> = {
  Submitted: 'הוגשה',
  UnderReview: 'בבדיקה',
  Approved: 'אושרה',
  Rejected: 'נדחתה',
}

export const SUPPORT_YEARS = [2025, 2024, 2023] as const

export const FILTER_FIELD_LABELS: Record<keyof GrantSearchFilters, string> = {
  organizationType: 'סוג גוף',
  domain: 'תחום',
  status: 'סטטוס',
  year: 'שנת תמיכה',
}

export interface FilterDescription {
  field: keyof GrantSearchFilters
  label: string
}

/** Hebrew "field: value" labels for every criterion that is set, in a fixed order. */
export function describeFilters(filters: GrantSearchFilters): FilterDescription[] {
  const values: Record<keyof GrantSearchFilters, string | null> = {
    organizationType: filters.organizationType ? ORGANIZATION_TYPE_LABELS[filters.organizationType] : null,
    domain: filters.domain ? DOMAIN_LABELS[filters.domain] : null,
    status: filters.status ? STATUS_LABELS[filters.status] : null,
    year: filters.year ? String(filters.year) : null,
  }

  return (Object.keys(values) as (keyof GrantSearchFilters)[])
    .filter((field) => values[field] !== null)
    .map((field) => ({ field, label: `${FILTER_FIELD_LABELS[field]}: ${values[field]}` }))
}
