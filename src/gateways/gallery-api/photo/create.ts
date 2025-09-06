import type { Photo } from '../../../context/photo/model/photo'
import { api } from '../../../helpers/api'

interface CreatePhotoPayload {
  title: string
}

export function createPhoto(payload: CreatePhotoPayload) {
  return api.post<Photo>('/photos', {
    title: payload.title,
  })
}
