import { api } from '../../../helpers/api'

interface ManagePhotoAlbumsPayload {
  photoId: string
  albumIds: string[]
}

export function managePhotoAlbums(payload: ManagePhotoAlbumsPayload) {
  return api.put(`/photos/${payload.photoId}/albums`, {
    albumsIds: payload.albumIds,
  })
}
