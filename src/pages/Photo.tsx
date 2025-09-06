import Text from '../components/text'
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
import { toast } from 'sonner'
import type { Album } from '../context/album/models/album'

export function Photo() {
  const { id } = useParams()
  const navigate = useNavigate()

  const {
    photo,
    isLoading: isLoadingPhoto,
    previousPhotoId,
    nextPhotoId,
    deletePhoto,
    updatePhotoAlbumsList,
  } = usePhoto(id)

  const { albums, isLoading: isLoadingAlbums } = useAlbums()

  const loadedPhoto = photo || ({} as Photo)

  if (!isLoadingPhoto && !photo) return <Text>Foto não encontrada</Text>

  const handleChangePhotoAlbumsList = async (newList: Album[]) => {
    const result = await updatePhotoAlbumsList(
      loadedPhoto.id,
      newList.map((album) => album.id),
    )
    toast[result.error ? 'error' : 'success'](result.message)
  }

  const handleRemovePhoto = async () => {
    if (!id) return

    const result = await deletePhoto(id)

    toast[result.error ? 'error' : 'success'](result.message)

    if (!result.error) {
      navigate('/')
    }
  }

  return (
    <div className="flex flex-col">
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
            <Button variant="destructive" onClick={handleRemovePhoto}>
              Excluir
            </Button>
          )}
        </div>

        <div>
          <Text variant="heading-medium">Álbums</Text>

          <AlbumsListSelectable
            albums={albums}
            checkedAlbums={loadedPhoto.albums || []}
            handleChangeCheckedlist={handleChangePhotoAlbumsList}
            isLoading={isLoadingAlbums}
            ViewComponent={AlbumsListSelectableVariants.ListVariant.View}
            SkeletonComponent={AlbumsListSelectableVariants.ListVariant.Skeleton}
          />
        </div>
      </main>
    </div>
  )
}
