import React, { memo } from 'react'
import type { Album } from '../../models/album'
import type { AlbumsListSelectableProps } from './types'
import Text from '../../../../components/text'

const Component = (props: AlbumsListSelectableProps) => {
  const {
    ViewComponent,
    SkeletonComponent,
    isLoading,
    handleChangeCheckedlist,
    checkedAlbums,
    selectionMode = 'multiple',
    ...viewProps
  } = props

  function isChecked(album: Album) {
    return checkedAlbums.some((a) => a.id === album.id)
  }

  function handleToggleCheckedFactory(album: Album) {
    return (ev: React.ChangeEvent<HTMLInputElement>) => {
      const isChecked = ev.target.checked
      let newCheckedAlbums: Album[] = []

      if (selectionMode === 'single') {
        newCheckedAlbums = isChecked ? [album] : []
      } else if (isChecked) {
        newCheckedAlbums = [...checkedAlbums, album]
      } else {
        newCheckedAlbums = checkedAlbums.filter((a) => a.id !== album.id)
      }

      handleChangeCheckedlist(newCheckedAlbums)
    }
  }

  if (isLoading) {
    return <SkeletonComponent />
  }

  if (props.albums.length === 0) {
    return (
      <Text variant="label-medium" className="text-placeholder">
        Nenhum álbum cadastrado
      </Text>
    )
  }

  return (
    <ViewComponent
      handleToggleCheckedFactory={handleToggleCheckedFactory}
      isChecked={isChecked}
      {...viewProps}
    />
  )
}

export const AlbumsListSelectable = memo(Component)
