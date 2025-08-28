import type { Album } from '../../album/models/album'

export interface Photo {
  id: string
  imageId: string
  title: string
  albums: Album[]
  albumsIds: string[]
}
