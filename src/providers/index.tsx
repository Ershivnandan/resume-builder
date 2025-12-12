'use client'

import { ReduxProvider } from './redux-provider'
import { QueryProvider } from './query-provider'
import { ThemeProvider } from './theme-provider'
import { AuthSessionProvider } from './session-provider'

type ProvidersProps = {
  children: React.ReactNode
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider>
      <AuthSessionProvider>
        <ReduxProvider>
          <QueryProvider>{children}</QueryProvider>
        </ReduxProvider>
      </AuthSessionProvider>
    </ThemeProvider>
  )
}
