import type { SerializedError } from '@reduxjs/toolkit'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'

export type ApiRequestError = FetchBaseQueryError | SerializedError | undefined

export type StatusMessages = Partial<Record<number, string>>

const UNEXPECTED_ERROR_MESSAGE = 'אירעה שגיאה בלתי צפויה. נסו שוב.'
const NETWORK_ERROR_MESSAGE = 'לא ניתן להתחבר לשרת. ודאו שהשרת פועל ונסו שוב.'

const DEFAULT_STATUS_MESSAGES: StatusMessages = {
  400: 'הבקשה אינה תקינה.',
  404: 'הפריט המבוקש לא נמצא.',
  409: 'הפריט כבר קיים.',
  500: 'אירעה שגיאה בשרת. נסו שוב מאוחר יותר.',
}

/**
 * Maps a failed request to a Hebrew message for the user. The server's
 * ProblemDetails texts are English and technical, so the HTTP status decides the
 * message; callers can override it per status for their own context.
 */
export function getErrorMessage(error: ApiRequestError, statusMessages: StatusMessages = {}): string | null {
  if (!error) {
    return null
  }
  if (!('status' in error)) {
    return UNEXPECTED_ERROR_MESSAGE
  }
  if (typeof error.status !== 'number') {
    return error.status === 'FETCH_ERROR' ? NETWORK_ERROR_MESSAGE : UNEXPECTED_ERROR_MESSAGE
  }
  return statusMessages[error.status] ?? DEFAULT_STATUS_MESSAGES[error.status] ?? UNEXPECTED_ERROR_MESSAGE
}
