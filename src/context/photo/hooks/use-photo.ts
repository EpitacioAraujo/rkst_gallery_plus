import { type IPhotoNewSchema } from './../photo-schema'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api, fetcher } from '../../../helpers/api'
import type { Photo } from '../model/photo'

interface PhotoResponse extends Photo {
  nextPhotoId?: string
  previousPhotoId?: string
}

export function usePhoto(id?: string) {
  const queryClient = useQueryClient()
  const { data, isLoading } = useQuery({
    queryKey: ['photo', id],
    queryFn: async () => fetcher<PhotoResponse>(`/photos/${id}`),
    enabled: !!id,
  })

  async function createPhoto(payload: IPhotoNewSchema) {
    try {
      const { data: photo } = await api.post<Photo>('/photos', {
        title: payload.title,
      })

      await api.post(
        `/photos/${photo.id}/image`,
        {
          file: payload.file,
        },
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      )

      if (payload.albums)
        await api.put(`photos/${photo.id}/albums`, {
          albumsIds: payload.albums,
        })

      queryClient.invalidateQueries({ queryKey: ['photos'] })

      return {
        success: true,
        message: 'Foto criada com sucesso',
      }
    } catch (error) {
      return {
        error: true,
        message: 'Erro ao criar foto',
        details: error,
      }
    }
  }

  return {
    photo: data || null,
    isLoading,
    nextPhotoId: data?.nextPhotoId,
    previousPhotoId: data?.previousPhotoId,
    createPhoto,
  }
}
