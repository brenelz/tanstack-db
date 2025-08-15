import { createFileRoute } from '@tanstack/solid-router'
import { useQueryClient } from '@tanstack/solid-query'
import { createCollection, useLiveQuery } from '@tanstack/solid-db'
import { queryCollectionOptions } from '@tanstack/query-db-collection';
import { createPerson, getPeople } from '../lib/people';

export const Route = createFileRoute('/demo/tanstack-db')({
  component: App,
})

function App() {
  const queryClient = useQueryClient()
  const peopleCollection = createCollection(queryCollectionOptions({
    queryKey: ['people'],
    queryFn: () => getPeople(),
    getKey: (person) => person.id,
    queryClient: queryClient,
    onInsert: async ({ transaction }) => {
      const people = transaction.mutations.map(m => m.modified)
      await createPerson({ data: people[0] });
    },
  }))

  const peopleQuery = useLiveQuery((q) => q.from({ people: peopleCollection }))

  return (
    <div class="p-4">
      <h1 class="text-2xl mb-4">People list from Swapi</h1>
      <button onClick={() => {
        peopleCollection.insert({ id: Math.random(), name: 'John Doe222222' })
      }}>Add person</button>
      <ul>
        {peopleQuery.data?.map((person) => (
          <li>{person.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
