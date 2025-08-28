import { useQuery } from '@tanstack/react-query'
import { fetcher } from '../../../helpers/api'
import type { Album } from '../models/album'

export function useAlbums() {
  const { data, isLoading } = useQuery({
    queryKey: ['albums'],
    queryFn: async () => fetcher<Album[]>('/albums'),
  })

  return { albums: data || [], isLoading }
}
