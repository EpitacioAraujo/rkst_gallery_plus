import { useQuery } from '@tanstack/react-query'
import { fetcher } from '../../../helpers/api'
import type { Photo } from '../model/photo'

interface PhotoResponse extends Photo {
  nextPhotoId?: string
  previousPhotoId?: string
}

export function usePhoto(id?: string) {
  const { data, isLoading } = useQuery({
    queryKey: ['photo', id],
    queryFn: async () => fetcher<PhotoResponse>(`/photos/${id}`),
    enabled: !!id,
  })

  return {
    photo: data || null,
    isLoading,
    nextPhotoId: data?.nextPhotoId,
    previousPhotoId: data?.previousPhotoId,
  }
}
