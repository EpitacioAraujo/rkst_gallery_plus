import type { Photo } from '../../../context/photo/model/photo'
import { fetcher } from '../../../helpers/api'

interface PhotoSummaryPayload {
  q?: string
}

export function summaryPhoto(payload: PhotoSummaryPayload) {
  return fetcher<Photo[]>(`/photos${payload.q}`)
}
