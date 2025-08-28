import Skeleton from '../../../components/skeleton'
import Text from '../../../components/text'
import type { Photo } from '../model/photo'
import type { PhotoList as PhotoListModel } from '../model/photoList'
import { PhotoWidget } from './photo-widget'

interface PhotoListProps extends PhotoListModel {
  isLoading?: boolean
  photos: Photo[]
  total: number
}

export function PhotoList(props: PhotoListProps) {
  const { isLoading, photos, total } = props

  if (isLoading)
    return (
      <div className="flex flex-col gap-4">
        <Text as="div" className="flex justify-end items-top gap-2 text-right text-placeholder">
          Total: <Skeleton className="w-4 h-5 rounded-md" />
        </Text>

        <div className="grid grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <PhotoWidget key={index} photo={{} as Photo} isLoading />
          ))}
        </div>
      </div>
    )

  if (photos.length === 0)
    return (
      <div className="h-80 flex justify-center items-center">
        <Text variant="heading-large" className="text-placeholder text-center">
          Nenhuma foto <br /> cadastrada
        </Text>
      </div>
    )

  return (
    <div className="flex justify-end flex-col gap-4">
      <Text as="div" className="flex justify-end items-top gap-2 text-right text-placeholder">
        Total: {total}
      </Text>

      <div className="grid grid-cols-4 gap-6">
        {photos.map((photo) => (
          <PhotoWidget key={photo.id} photo={photo} />
        ))}
      </div>
    </div>
  )
}
