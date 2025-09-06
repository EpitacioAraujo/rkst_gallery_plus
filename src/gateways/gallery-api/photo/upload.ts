import { api } from '../../../helpers/api'

interface UploadPhotoPayload {
  photoId: string
  image: File
}
export function uploadPhoto(payload: UploadPhotoPayload) {
  return api.post<null>(
    `/photos/${payload.photoId}/image`,
    {
      file: payload.image,
    },
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  )
}
