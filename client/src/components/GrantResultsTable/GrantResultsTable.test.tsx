import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { approvedSportsGrant, rejectedMuseumGrant } from '../../test/fixtures'
import { renderWithTheme } from '../../test/renderWithProviders'
import { GrantResultsTable } from './GrantResultsTable'

describe('GrantResultsTable', () => {
  it('shows each grant with Hebrew labels and the result count', () => {
    renderWithTheme(
      <GrantResultsTable grants={[approvedSportsGrant, rejectedMuseumGrant]} isLoading={false} errorMessage={null} />,
    )

    expect(screen.getByRole('heading', { name: /\(2 תוצאות\)/ })).toBeInTheDocument()
    const firstRow = screen.getByRole('row', { name: /2025-0001/ })
    expect(within(firstRow).getByText('עמותה')).toBeInTheDocument()
    expect(within(firstRow).getByText('ספורט')).toBeInTheDocument()
    expect(within(firstRow).getByText('אושרה')).toBeInTheDocument()
    expect(within(screen.getByRole('row', { name: /2024-0007/ })).getByText('נדחתה')).toBeInTheDocument()
  })

  it('shows an empty-state message when nothing matches', () => {
    renderWithTheme(<GrantResultsTable grants={[]} isLoading={false} errorMessage={null} />)

    expect(screen.getByText('לא נמצאו בקשות התואמות את החיפוש.')).toBeInTheDocument()
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })

  it('shows the error instead of the table', () => {
    renderWithTheme(<GrantResultsTable grants={[]} isLoading={false} errorMessage="שגיאה" />)

    expect(screen.getByRole('alert')).toHaveTextContent('שגיאה')
  })
})
