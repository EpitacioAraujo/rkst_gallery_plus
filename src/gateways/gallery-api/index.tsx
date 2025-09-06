import { createAlbum } from './albums/create'
import { managePhotoAlbums } from './albums/menagePhotoAlbums'
import { createPhoto } from './photo/create'
import { deletePhoto } from './photo/delete'
import { getPhoto } from './photo/get'
import { summaryPhoto } from './photo/summary'
import { uploadPhoto } from './photo/upload'

export const galleryApi = {
  createPhoto,
  deletePhoto,
  uploadPhoto,
  getPhoto,
  summaryPhoto,
  createAlbum,
  managePhotoAlbums,
}
