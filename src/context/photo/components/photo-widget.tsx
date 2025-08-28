import { Link } from 'react-router'
import Badge from '../../../components/badge'
import { buttonVariants } from '../../../components/button'
import Image from '../../../components/image'
import Skeleton from '../../../components/skeleton'
import Text from '../../../components/text'
import type { Photo } from '../model/photo'

function PhotoWidgetView({ photo }: { photo: Photo }) {
  return (
    <div className="flex flex-col gap-4">
      <Image
        src={`${import.meta.env.VITE_IMAGES_URL}/${photo.imageId}`}
        alt={photo.id}
        className="w-full h-36 rounded-lg"
      />

      <Text>{photo.title}</Text>

      <div className="flex flex-wrap gap-2">
        {photo.albums.slice(0, 2).map((album) => (
          <Badge key={album.id}>
            <Text variant="label-small">{album.title}</Text>
          </Badge>
        ))}

        {photo.albums.length > 1 && (
          <Badge>
            <Text variant="label-small">{`+ ${photo.albums.length - 1}`}</Text>
          </Badge>
        )}
      </div>

      <Link to={`photo/${photo.id}`} className={buttonVariants({ variant: 'secondary' })}>
        <Text>Detalhes</Text>
      </Link>
    </div>
  )
}

function PhotoWidgetSkeleton() {
  return (
    <div className="flex flex-col gap-4 w-full">
      <Skeleton className="w-full h-36 rounded" />
      <Skeleton className="w-full h-5 rounded" />

      <div className="flex gap-4">
        <Skeleton className="w-1/2 h-7 rounded" />
        <Skeleton className="w-1/2 h-7 rounded" />
      </div>

      <Skeleton className="w-full h-10 rounded" />
    </div>
  )
}

interface PhotoWidgetProps {
  photo?: Photo
  isLoading?: boolean
}

export function PhotoWidget(props: PhotoWidgetProps) {
  const { photo, isLoading } = props

  if (isLoading) return <PhotoWidgetSkeleton />

  if (!photo) return <Text className="text-center">Foto não encontrada</Text>

  return <PhotoWidgetView photo={photo} />
}
