import React, { useEffect } from 'react'
import type { Album } from '../../models/album'
import type { AlbumsListSelectableProps } from './types'

export function AlbumsListSelectable(props: AlbumsListSelectableProps) {
  const {
    ViewComponent,
    SkeletonComponent,
    isLoading,
    handleChangeCheckedlist,
    checkedAlbums,
    ...viewProps
  } = props

  function isChecked(album: Album) {
    return checkedAlbums.some((a) => a.id === album.id)
  }

  function handleToggleCheckedFactory(album: Album) {
    return (ev: React.ChangeEvent<HTMLInputElement>) => {
      const isChecked = ev.target.checked
      let newCheckedAlbums: Album[] = []

      if (isChecked) {
        newCheckedAlbums = [...checkedAlbums, album]
      } else {
        newCheckedAlbums = checkedAlbums.filter((a) => a.id !== album.id)
      }

      handleChangeCheckedlist(newCheckedAlbums)
    }
  }

  useEffect(() => {
    return () => {
      handleChangeCheckedlist([])
    }
  }, [handleChangeCheckedlist])

  if (isLoading) {
    return <SkeletonComponent />
  }

  return (
    <ViewComponent
      handleToggleCheckedFactory={handleToggleCheckedFactory}
      isChecked={isChecked}
      {...viewProps}
    />
  )
}
