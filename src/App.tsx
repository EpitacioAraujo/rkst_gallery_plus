import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Router } from './router'
import { NuqsAdapter } from 'nuqs/adapters/react-router/v7'
const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <Router />
      </NuqsAdapter>
    </QueryClientProvider>
  )
}
