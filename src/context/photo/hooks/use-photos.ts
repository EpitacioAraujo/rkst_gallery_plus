import { useQuery } from '@tanstack/react-query'
import { fetcher } from '../../../helpers/api'
import type { Photo } from '../model/photo'
import { createSerializer, useQueryState, parseAsString } from 'nuqs'

const createSearchParams = createSerializer({
  albumId: parseAsString,
})

export function usePhotos() {
  const [albumId, setAlbumId] = useQueryState('albumId')

  const { data, isLoading } = useQuery({
    queryKey: ['photos', albumId],
    queryFn: async () =>
      fetcher<Photo[]>(
        `/photos${createSearchParams({
          albumId,
        })}`,
      ),
  })

  return {
    photos: data || [],
    isLoading,
    filters: {
      albumId,
      setAlbumId,
    },
  }
}
