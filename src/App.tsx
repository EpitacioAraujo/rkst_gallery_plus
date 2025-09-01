import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Router } from './router'
import { Toaster } from 'sonner'
import { NuqsAdapter } from 'nuqs/adapters/react-router/v7'
const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <Toaster position="bottom-center" />
        <Router />
      </NuqsAdapter>
    </QueryClientProvider>
  )
}
