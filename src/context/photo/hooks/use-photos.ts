import { useQuery } from '@tanstack/react-query'
import { fetcher } from '../../../helpers/api'
import type { Photo } from '../model/photo'

export function usePhotos() {
  const { data, isLoading } = useQuery({
    queryKey: ['photos'],
    queryFn: async () => fetcher<Photo[]>('/photos'),
  })

  return {
    photos: data || [],
    isLoading,
  }
}
