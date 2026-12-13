import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { approvedNonProfitsQuery, approvedSportsGrant, rejectedMuseumGrant } from '../../test/fixtures'
import { renderWithProviders, stubFetch } from '../../test/renderWithProviders'
import { GrantsSearchPage } from './GrantsSearchPage'

function stubServer() {
  return stubFetch((url) => {
    if (url.pathname.endsWith('/saved-queries')) {
      return { body: [approvedNonProfitsQuery] }
    }
    if (url.pathname.endsWith('/natural-language-search')) {
      return { body: { filters: { domain: 'Sports', status: 'Approved' }, results: [approvedSportsGrant] } }
    }
    return { body: [approvedSportsGrant, rejectedMuseumGrant] }
  })
}

describe('GrantsSearchPage', () => {
  it('loads all grant requests and the saved queries on start', async () => {
    stubServer()
    renderWithProviders(<GrantsSearchPage />)

    expect(await screen.findByRole('row', { name: /2025-0001/ })).toBeInTheDocument()
    expect(screen.getByRole('row', { name: /2024-0007/ })).toBeInTheDocument()
    expect(await screen.findByText(approvedNonProfitsQuery.name)).toBeInTheDocument()
  })

  it('shows the recognized filters and their results after a free-text search', async () => {
    const user = userEvent.setup()
    const fetchMock = stubServer()
    renderWithProviders(<GrantsSearchPage />)
    await screen.findByRole('row', { name: /2024-0007/ })

    await user.type(screen.getByRole('textbox', { name: 'מה תרצו לחפש?' }), 'בקשות שאושרו בספורט')
    await user.click(screen.getByRole('button', { name: 'פענח וחפש' }))

    expect(await screen.findByText('תחום: ספורט')).toBeInTheDocument()
    expect(screen.getByText('סטטוס: אושרה')).toBeInTheDocument()
    expect(screen.queryByRole('row', { name: /2024-0007/ })).not.toBeInTheDocument()
    const grantSearches = fetchMock.mock.calls.filter(([request]) => new URL(request.url).pathname === '/api/grant-requests')
    expect(grantSearches).toHaveLength(1)
  })

  it('shows a connection error when the server is unreachable', async () => {
    stubFetch(() => {
      throw new TypeError('Failed to fetch')
    })
    renderWithProviders(<GrantsSearchPage />)

    expect(await screen.findAllByText(/לא ניתן להתחבר לשרת/)).not.toHaveLength(0)
  })
})
