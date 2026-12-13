import { describe, expect, it } from 'vitest'
import { createAppStore } from '../store/store'
import { approvedSportsGrant } from '../test/fixtures'
import { stubFetch } from '../test/renderWithProviders'
import { compactFilters, grantsApi } from './grantsApi'

describe('compactFilters', () => {
  it('keeps only the criteria that are set', () => {
    expect(compactFilters({ organizationType: null, domain: 'Sports', status: undefined, year: 2025 })).toEqual({
      domain: 'Sports',
      year: 2025,
    })
  })
})

describe('searchGrantRequests', () => {
  it('sends only the set filters in the query string', async () => {
    const fetchMock = stubFetch(() => ({ body: [approvedSportsGrant] }))
    const store = createAppStore()

    const result = await store.dispatch(
      grantsApi.endpoints.searchGrantRequests.initiate({ domain: 'Sports', status: null, year: 2025 }),
    )

    const requestedUrl = new URL(fetchMock.mock.calls[0][0].url)
    expect(requestedUrl.pathname).toBe('/api/grant-requests')
    expect(Object.fromEntries(requestedUrl.searchParams)).toEqual({ domain: 'Sports', year: '2025' })
    expect(result.data).toEqual([approvedSportsGrant])
  })
})
