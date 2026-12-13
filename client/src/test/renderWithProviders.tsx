import { ThemeProvider } from '@mui/material/styles'
import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { Provider } from 'react-redux'
import { vi } from 'vitest'
import { createAppStore } from '../store/store'
import { theme } from '../theme/theme'

export function renderWithProviders(ui: ReactElement) {
  const store = createAppStore()
  return {
    store,
    ...render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>{ui}</ThemeProvider>
      </Provider>,
    ),
  }
}

export function renderWithTheme(ui: ReactElement) {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>)
}

/** Replaces the global fetch; `respond` builds the JSON body and status for each requested URL. */
export function stubFetch(respond: (url: URL, request: Request) => { status?: number; body?: unknown }) {
  const fetchMock = vi.fn(async (request: Request) => {
    const { status = 200, body } = respond(new URL(request.url), request)
    return new Response(body === undefined ? null : JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}
