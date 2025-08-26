import cx from 'classnames'
import Skeleton from '../../../components/skeleton'
import Button from '../../../components/button'
import Text from '../../../components/text'
import type { Album } from '../models/album'

interface AlbumsFilterProps extends React.ComponentProps<'div'> {
  isLoading?: boolean
  albums: Album[]
}

export function AlbumsFilter(props: AlbumsFilterProps) {
  const { isLoading, albums, className, ...rest } = props

  if (isLoading) {
    return (
      <div className={cx('flex gap-3.5', className)} {...rest}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={`album-skeleton-ghost-${index}`} className="w-24 h-10 rounded-md" />
        ))}
      </div>
    )
  }

  return (
    <div className={cx('flex gap-3.5', className)} {...rest}>
      <Button>
        <Text>Todos</Text>
      </Button>

      {albums.map((album) => (
        <Button variant="ghost" key={album.id}>
          <Text key={album.id} as="div" className="flex items-top gap-2 text-right">
            {album.title}
          </Text>
        </Button>
      ))}
    </div>
  )
}
