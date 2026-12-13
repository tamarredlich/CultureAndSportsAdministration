import { describe, expect, it } from 'vitest'
import { getErrorMessage } from './apiError'

describe('getErrorMessage', () => {
  it('returns null when there is no error', () => {
    expect(getErrorMessage(undefined)).toBeNull()
  })

  it('explains that the server cannot be reached on a network failure', () => {
    expect(getErrorMessage({ status: 'FETCH_ERROR', error: 'TypeError: Failed to fetch' })).toContain('לא ניתן להתחבר לשרת')
  })

  it('maps a ProblemDetails response to a Hebrew message by status', () => {
    const problem = { status: 404, data: { title: 'Not Found', status: 404 } }
    expect(getErrorMessage(problem)).toBe('הפריט המבוקש לא נמצא.')
  })

  it('prefers a caller-specific message for the status', () => {
    const conflict = { status: 409, data: { title: 'Conflict', status: 409 } }
    expect(getErrorMessage(conflict, { 409: 'השם כבר קיים' })).toBe('השם כבר קיים')
  })

  it('falls back to a general message for unknown errors', () => {
    expect(getErrorMessage({ message: 'boom' })).toBe('אירעה שגיאה בלתי צפויה. נסו שוב.')
    expect(getErrorMessage({ status: 418, data: null })).toBe('אירעה שגיאה בלתי צפויה. נסו שוב.')
  })
})
