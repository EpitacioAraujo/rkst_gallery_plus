import { api } from '../../../helpers/api'

interface CreateAlbumPayload {
  title: string
}

export function createAlbum(payload: CreateAlbumPayload) {
  return api.post('/albums', {
    title: payload.title,
  })
}
