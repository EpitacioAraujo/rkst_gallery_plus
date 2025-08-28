import Text from '../components/text'
import Container from '../components/container'
import type { Photo } from '../context/photo/model/photo'
import { PhotoNavigator } from '../context/photo/components/photos-navigator'
import Skeleton from '../components/skeleton'
import Image from '../components/image'
import Button from '../components/button'
import {
  AlbumsListSelectable,
  AlbumsListSelectableVariants,
} from '../context/album/components/albums-list-selectable/index'
import { useAlbums } from '../context/album/hooks/use-albums'
import { useNavigate, useParams } from 'react-router'
import { usePhoto } from '../context/photo/hooks/use-photo'

export function Photo() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { photo, isLoading: isLoadingPhoto, previousPhotoId, nextPhotoId } = usePhoto(id)
  const { albums, isLoading: isLoadingAlbums } = useAlbums()

  const loadedPhoto = photo || ({} as Photo)

  if (!isLoadingPhoto && !photo) return <Text>Foto não encontrada</Text>

  return (
    <Container className="w-full flex flex-col px-0">
      <header className="w-full flex justify-between items-center gap-2">
        {isLoadingPhoto ? (
          <Skeleton className="h-10 flex-[0.75]" />
        ) : (
          <Text variant="heading-large">{loadedPhoto.title}</Text>
        )}

        <PhotoNavigator
          isLoading={isLoadingPhoto}
          onPreview={() => navigate(`/photo/${previousPhotoId}`)}
          onNext={() => navigate(`/photo/${nextPhotoId}`)}
          withoutPreview={previousPhotoId === null}
          withoutNext={nextPhotoId === null}
        />
      </header>

      <main className="grid grid-cols-[21rem_1fr] gap-4 mt-8">
        <div className="flex flex-col gap-4 h-100">
          {isLoadingPhoto ? (
            <Skeleton className="h-full" />
          ) : (
            <Image
              src={`${import.meta.env.VITE_IMAGES_URL}/${loadedPhoto.imageId}`}
              className="h-full"
            />
          )}

          {isLoadingPhoto ? (
            <Skeleton className="h-10 w-24" />
          ) : (
            <Button variant="destructive">Excluir</Button>
          )}
        </div>

        <div>
          <Text variant="heading-medium">Álbums</Text>

          <AlbumsListSelectable
            albums={albums}
            checkedAlbums={loadedPhoto.albums || []}
            handleChangeCheckedlist={console.log}
            isLoading={isLoadingAlbums}
            ViewComponent={AlbumsListSelectableVariants.ListVariant.View}
            SkeletonComponent={AlbumsListSelectableVariants.ListVariant.Skeleton}
          />
        </div>
      </main>
    </Container>
  )
}
