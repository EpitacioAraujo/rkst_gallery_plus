import { api } from '../../../helpers/api'

interface DeletePhotoPayload {
  photoId: string
}
export function deletePhoto(payload: DeletePhotoPayload) {
  return api.delete(`/photos/${payload.photoId}`)
}
