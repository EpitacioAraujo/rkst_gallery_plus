import { AlbumsListSelectableVariants } from '../context/album/components/albums-list-selectable'
import { AlbumsListSelectable } from '../context/album/components/albums-list-selectable/core'
import { useAlbums } from '../context/album/hooks/use-albums'
import { usePhotos } from '../context/photo/hooks/use-photos'
import { useMemo, useCallback } from 'react'
import Text from '../components/text'
import Button from '../components/button'
import { PhotoList } from '../context/photo/components/photo-list'
import type { Album } from '../context/album/models/album'

export function Home() {
  const { albums, isLoading: isLoadingAlbums } = useAlbums()
  const { photos, isLoading: isLoadingPhotos, filters: photoFilters } = usePhotos()

  const selectedAlbum = useMemo(() => {
    return albums.find((album) => album.id === photoFilters.albumId)
  }, [albums, photoFilters.albumId])

  const handleChangeSelectedAlbum = useCallback(
    (albums: Album[]) => {
      photoFilters.setAlbumId(albums[0]?.id ?? null)
    },
    [photoFilters],
  )

  const handleClearSelectedAlbum = useCallback(() => {
    photoFilters.setAlbumId(null)
  }, [photoFilters])

  return (
    <div className="mb-10">
      <div className="flex gap-4 items-center">
        <Text variant="label-medium">Álbums: </Text>
        <Button
          variant={photoFilters.albumId == null ? 'primary' : 'ghost'}
          onClick={handleClearSelectedAlbum}
        >
          <Text>Todos</Text>
        </Button>

        <AlbumsListSelectable
          isLoading={isLoadingAlbums}
          albums={albums}
          checkedAlbums={selectedAlbum ? [selectedAlbum] : []}
          handleChangeCheckedlist={handleChangeSelectedAlbum}
          selectionMode="single"
          ViewComponent={AlbumsListSelectableVariants.ButtonVariant.View}
          SkeletonComponent={AlbumsListSelectableVariants.ButtonVariant.Skeleton}
        />
      </div>

      <PhotoList isLoading={isLoadingPhotos} photos={photos} total={photos.length} />
    </div>
  )
}
