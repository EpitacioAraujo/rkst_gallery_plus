import type { Photo } from '../../../context/photo/model/photo'
import { fetcher } from '../../../helpers/api'

interface PhotoPayload {
  photoId: string
}

interface PhotoResponse extends Photo {
  nextPhotoId?: string
  previousPhotoId?: string
}

export function getPhoto(payload: PhotoPayload) {
  return fetcher<PhotoResponse>(`/photos/${payload.photoId}`)
}
