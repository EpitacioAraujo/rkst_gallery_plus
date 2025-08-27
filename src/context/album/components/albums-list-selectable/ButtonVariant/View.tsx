import Text from '../../../../../components/text'
import type { AlbumsListSelectableViewProps } from '../types'
import cx from 'classnames'

export function AlbumsListSelectableButtonView(props: AlbumsListSelectableViewProps) {
  const { albums, handleToggleCheckedFactory, isChecked, ...rest } = props

  console.log('renderER')

  return (
    <ul className={`flex gap-4`} {...rest}>
      {albums.map((album) => (
        <li key={`album-item-${album.id}`}>
          <label
            className={cx(
              'px-4 py-2 rounded border border-border-primary transition cursor-pointer',
              {
                ['bg-accent-brand hover:bg-accent-brand-light']: isChecked(album),
                ['bg-background hover:bg-background-secondary']: !isChecked(album),
              },
            )}
          >
            <span className="flex-1 text-left">
              <Text variant="label-medium">{album.title}</Text>
            </span>

            <input
              type="checkbox"
              checked={isChecked(album)}
              onChange={handleToggleCheckedFactory(album)}
              className="sr-only"
            />
          </label>
        </li>
      ))}
    </ul>
  )
}
