import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { renderWithTheme } from '../../test/renderWithProviders'
import { FilterPanel } from './FilterPanel'

function renderFilterPanel() {
  const handlers = {
    onFiltersChange: vi.fn(),
    onTextFilterChange: vi.fn(),
    onSearch: vi.fn(),
    onReset: vi.fn(),
    onSaveQuery: vi.fn(),
  }
  renderWithTheme(<FilterPanel filters={{ domain: 'Culture' }} textFilter="" {...handlers} />)
  return handlers
}

describe('FilterPanel', () => {
  it('reports the selected value of a filter', async () => {
    const user = userEvent.setup()
    const { onFiltersChange } = renderFilterPanel()

    await user.click(screen.getByRole('combobox', { name: 'תחום' }))
    await user.click(screen.getByRole('option', { name: 'ספורט' }))

    expect(onFiltersChange).toHaveBeenCalledWith({ domain: 'Sports' })
  })

  it('reports "any" as null', async () => {
    const user = userEvent.setup()
    const { onFiltersChange } = renderFilterPanel()

    await user.click(screen.getByRole('combobox', { name: 'תחום' }))
    await user.click(screen.getByRole('option', { name: 'הכל' }))

    expect(onFiltersChange).toHaveBeenCalledWith({ domain: null })
  })

  it('runs the search and the reset from their buttons', async () => {
    const user = userEvent.setup()
    const { onSearch, onReset } = renderFilterPanel()

    await user.click(screen.getByRole('button', { name: 'חפש' }))
    await user.click(screen.getByRole('button', { name: 'נקה מסננים' }))

    expect(onSearch).toHaveBeenCalledOnce()
    expect(onReset).toHaveBeenCalledOnce()
  })
})
