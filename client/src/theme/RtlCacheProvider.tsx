import createCache from '@emotion/cache'
import { CacheProvider } from '@emotion/react'
import type { PropsWithChildren } from 'react'
import { prefixer } from 'stylis'
import rtlPlugin from 'stylis-plugin-rtl'

// MUI writes left/right styles; this plugin mirrors them so the whole UI flows right-to-left.
const rtlCache = createCache({ key: 'muirtl', stylisPlugins: [prefixer, rtlPlugin] })

export function RtlCacheProvider({ children }: PropsWithChildren) {
  return <CacheProvider value={rtlCache}>{children}</CacheProvider>
}
