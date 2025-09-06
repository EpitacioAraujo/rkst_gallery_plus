import { useQuery } from '@tanstack/react-query'
import { createSerializer, useQueryState, parseAsString } from 'nuqs'
import { galleryApi } from '../../../gateways/gallery-api'

const createSearchParams = createSerializer({
  albumId: parseAsString,
  q: parseAsString,
})

export function usePhotos() {
  const [albumId, setAlbumId] = useQueryState('albumId')
  const [q, setQ] = useQueryState('q')

  const { data, isLoading } = useQuery({
    queryKey: ['photos', albumId, q],
    queryFn: async () => galleryApi.summaryPhoto({ q: createSearchParams({ albumId, q }) }),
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
