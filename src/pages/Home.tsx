import { useState } from 'react'
import { AlbumsListSelectableVariants } from '../context/album/components/albums-list-selectable'
import { AlbumsListSelectable } from '../context/album/components/albums-list-selectable/core'
import { useAlbums } from '../context/album/hooks/use-albums'
import { PhotoList } from '../context/photo/components/photo-list'
import type { Album } from '../context/album/models/album'
import Button from '../components/button'
import Text from '../components/text'
import { usePhotos } from '../context/photo/hooks/use-photos'

export function Home() {
  const { albums, isLoading: isLoadingAlbums } = useAlbums()
  const { photos, isLoading: isLoadingPhotos } = usePhotos()

  const [checkedAlbums, setCheckedAlbums] = useState<Album[]>([])

  return (
    <>
      <div className="flex gap-4 items-center">
        <Text variant="label-medium">Álbums: </Text>
        <Button>
          <Text>Todos</Text>
        </Button>

        <AlbumsListSelectable
          isLoading={isLoadingAlbums}
          albums={albums}
          checkedAlbums={checkedAlbums}
          handleChangeCheckedlist={setCheckedAlbums}
          ViewComponent={AlbumsListSelectableVariants.ButtonVariant.View}
          SkeletonComponent={AlbumsListSelectableVariants.ButtonVariant.Skeleton}
        />
      </div>

      <PhotoList isLoading={isLoadingPhotos} photos={photos} total={photos.length} />
    </>
  )
}
