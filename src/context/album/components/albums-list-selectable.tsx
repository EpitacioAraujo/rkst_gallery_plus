import Divider from '../../../components/divider'
import InputCheckbox from '../../../components/input-checkbox'
import Skeleton from '../../../components/skeleton'
import Text from '../../../components/text'
import type { Photo } from '../../photo/model/photo'
import type { Album } from '../models/album'

function AlbumsListSelectableSkeleton() {
  return (
    <ul>
      {Array.from({ length: 3 }).map((_, index) => (
        <li key={`album-item-skeleton-${index}`}>
          <Skeleton className="h-12" />
        </li>
      ))}
    </ul>
  )
}

interface AlbumsListSelectableViewProps extends React.ComponentProps<'ul'> {
  albums: Album[]
  photo?: Photo
  handleToggleChecked: (state: boolean, album: Album) => void
}

function AlbumsListSelectableView(props: AlbumsListSelectableViewProps) {
  const { albums, photo, className, handleToggleChecked, ...rest } = props

  function isChecked(album: Album) {
    if (!photo) return false
    return photo.albums.some((a) => a.id === album.id)
  }

  function handleToggleCheckedFactory(album: Album) {
    return (ev: React.ChangeEvent<HTMLInputElement>) => {
      handleToggleChecked(ev.target.checked, album)
    }
  }

  return (
    <ul className={className} {...rest}>
      {albums.map((album, index) => (
        <li key={album.id}>
          <div className="flex justify-between gap-2">
            <Text variant="label-medium">{album.title}</Text>
            <InputCheckbox
              defaultChecked={isChecked(album)}
              onChange={handleToggleCheckedFactory(album)}
            />
          </div>

          {index < albums.length - 1 && <Divider className="my-3" />}
        </li>
      ))}
    </ul>
  )
}

interface AlbumsListSelectableProps extends AlbumsListSelectableViewProps {
  isLoading: boolean
}

export function AlbumsListSelectable(props: AlbumsListSelectableProps) {
  const { isLoading, ...rest } = props

  if (isLoading) return <AlbumsListSelectableSkeleton />

  return <AlbumsListSelectableView {...rest} />
}
