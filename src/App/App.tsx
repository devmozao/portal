import { type FC, type JSX, type ReactNode } from 'react'

import { ErrorBoundaryProvider, QueryProvider } from '@/providers'

type AppProviderProps = {
  children: ReactNode
}

const App: FC<AppProviderProps> = ({ children }): JSX.Element => {
  return (
    <ErrorBoundaryProvider>
      <QueryProvider>{children}</QueryProvider>
    </ErrorBoundaryProvider>
  )
}

export { App }
