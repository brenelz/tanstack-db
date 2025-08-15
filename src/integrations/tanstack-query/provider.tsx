import { QueryClient, QueryClientProvider } from '@tanstack/solid-query'
import { broadcastQueryClient } from '@tanstack/query-broadcast-client-experimental'
import type { JSX } from 'solid-js'

const queryClient = new QueryClient()


broadcastQueryClient({
  queryClient,
  broadcastChannel: 'my-app',
})

export default function AppTanstackQueryProvider(props: {
  children: JSX.Element
}) {
  return (
    <QueryClientProvider client={queryClient}>
      {props.children}
    </QueryClientProvider>
  )
}
