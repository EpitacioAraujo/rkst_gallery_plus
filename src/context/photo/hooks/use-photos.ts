import { useQuery } from '@tanstack/react-query'
import { fetcher } from '../../../helpers/api'
import type { Photo } from '../model/photo'
import { createSerializer, useQueryState, parseAsString } from 'nuqs'

const createSearchParams = createSerializer({
  albumId: parseAsString,
  q: parseAsString,
})

export function usePhotos() {
  const [albumId, setAlbumId] = useQueryState('albumId')
  const [q, setQ] = useQueryState('q')

  const { data, isLoading } = useQuery({
    queryKey: ['photos', albumId, q],
    queryFn: async () =>
      fetcher<Photo[]>(
        `/photos${createSearchParams({
          albumId,
          q,
        })}`,
      ),
  })

  return {
    photos: data || [],
    isLoading,
    filters: {
      albumId,
      setAlbumId,
      q,
      setQ,
    },
  }
}
