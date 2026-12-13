import type { GrantRequest, SavedQuery } from '../types/grants'

export const approvedSportsGrant: GrantRequest = {
  id: 1,
  requestNumber: '2025-0001',
  organizationName: 'עמותת אור לקהילה',
  organizationType: 'NonProfit',
  domain: 'Sports',
  status: 'Approved',
  year: 2025,
  requestedAmount: 120000,
}

export const rejectedMuseumGrant: GrantRequest = {
  id: 2,
  requestNumber: '2024-0007',
  organizationName: 'מוזיאון העמק',
  organizationType: 'CulturalInstitution',
  domain: 'Museums',
  status: 'Rejected',
  year: 2024,
  requestedAmount: 80000,
}

export const approvedNonProfitsQuery: SavedQuery = {
  id: 3,
  name: 'עמותות שאושרו 2025',
  filters: { organizationType: 'NonProfit', status: 'Approved', year: 2025 },
  createdAt: '2026-12-13T10:00:00Z',
}
