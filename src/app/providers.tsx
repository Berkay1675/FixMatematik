import * as React from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { AuthProvider } from '@/contexts/AuthContext'
import { UiStoreProvider } from '@/store/uiStore'
import { TooltipProvider } from '@/components/ui/tooltip'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <UiStoreProvider>
            <TooltipProvider>
              {children}
              <Toaster
                position="top-center"
                toastOptions={{
                  className: 'rounded-xl! text-sm!',
                  success: { iconTheme: { primary: 'hsl(221 83% 53%)', secondary: 'white' } },
                }}
              />
            </TooltipProvider>
          </UiStoreProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
