import type { Album } from '../../models/album'

export interface AlbumsListSelectableViewProps extends React.ComponentProps<'ul'> {
  albums: Album[]
  handleToggleCheckedFactory: (album: Album) => (ev: React.ChangeEvent<HTMLInputElement>) => void
  isChecked: (album: Album) => boolean
}

export interface AlbumsListSelectableProps
  extends Omit<
    AlbumsListSelectableViewProps,
    'handleToggleCheckedFactory' | 'isDefaultChecked' | 'isChecked'
  > {
  isLoading: boolean
  checkedAlbums: Album[]
  selectionMode?: 'single' | 'multiple'
  variant?: 'list' | 'button'
  handleChangeCheckedlist: (albums: Album[]) => void
  ViewComponent: React.ComponentType<AlbumsListSelectableViewProps>
  SkeletonComponent: React.ComponentType
}
