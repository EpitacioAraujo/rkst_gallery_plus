import { useQuery } from '@tanstack/react-query'
import { fetcher } from '../../../helpers/api'
import type { Album } from '../models/album'
import { useMemo } from 'react'

export function useAlbums() {
  const { data, isLoading } = useQuery({
    queryKey: ['albums'],
    queryFn: async () => fetcher<Album[]>('/albums'),
  })

  const albumsDictionary = useMemo(() => {
    return (data || []).reduce(
      (acc, album) => {
        acc[album.id] = album
        return acc
      },
      {} as Record<string, Album>,
    )
  }, [data])

  return { albums: data || [], albumsDictionary, isLoading }
}
