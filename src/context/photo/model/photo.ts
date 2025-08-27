import type { Album } from '../../album/models/album'

export interface Photo {
  id: string
  url: string
  description: string
  albums: Album[]
}
