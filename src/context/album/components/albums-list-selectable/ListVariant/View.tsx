import Divider from '../../../../../components/divider'
import InputCheckbox from '../../../../../components/input-checkbox'
import Text from '../../../../../components/text'
import type { AlbumsListSelectableViewProps } from '../types'

export function AlbumsListSelectableListView(props: AlbumsListSelectableViewProps) {
  const { albums, className, handleToggleCheckedFactory, isChecked, ...rest } = props

  return (
    <ul className={className} {...rest}>
      {albums.map((album, index) => (
        <li key={`album-item-${album.id}`}>
          <div className="flex justify-between gap-2">
            <Text variant="label-medium">{album.title}</Text>
            <InputCheckbox
              onChange={handleToggleCheckedFactory(album)}
              checked={isChecked(album)}
            />
          </div>
          {index < albums.length - 1 && <Divider className="my-3" />}
        </li>
      ))}
    </ul>
  )
}
