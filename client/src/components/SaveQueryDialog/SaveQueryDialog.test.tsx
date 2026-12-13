import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { renderWithTheme } from '../../test/renderWithProviders'
import { SaveQueryDialog } from './SaveQueryDialog'

function renderDialog(errorMessage: string | null = null) {
  const onSave = vi.fn()
  renderWithTheme(
    <SaveQueryDialog
      filters={{ domain: 'Sports' }}
      isSaving={false}
      errorMessage={errorMessage}
      onSave={onSave}
      onClose={vi.fn()}
    />,
  )
  return onSave
}

describe('SaveQueryDialog', () => {
  it('blocks saving without a name', async () => {
    const user = userEvent.setup()
    const onSave = renderDialog()

    await user.click(screen.getByRole('button', { name: 'שמירה' }))

    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByText('יש להזין שם לשאילתה.')).toBeInTheDocument()
  })

  it('saves with the entered name', async () => {
    const user = userEvent.setup()
    const onSave = renderDialog()

    await user.type(screen.getByRole('textbox', { name: /שם השאילתה/ }), 'ספורט 2025')
    await user.click(screen.getByRole('button', { name: 'שמירה' }))

    expect(onSave).toHaveBeenCalledWith('ספורט 2025')
  })

  it('shows the filters that will be saved and a server error', () => {
    renderDialog('כבר קיימת שאילתה שמורה בשם זה.')

    expect(screen.getByText('תחום: ספורט')).toBeInTheDocument()
    expect(screen.getByText('כבר קיימת שאילתה שמורה בשם זה.')).toBeInTheDocument()
  })
})
