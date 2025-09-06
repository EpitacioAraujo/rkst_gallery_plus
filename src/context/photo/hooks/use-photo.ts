import { type IPhotoNewSchema } from './../photo-schema'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { galleryApi } from '../../../gateways/gallery-api'

export function usePhoto(id?: string) {
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['photo', id],
    queryFn: async () => (id ? galleryApi.getPhoto({ photoId: id }) : null),
    enabled: !!id,
  })

  async function createPhoto(payload: IPhotoNewSchema) {
    try {
      const { data: photo } = await galleryApi.createPhoto({
        title: payload.title,
      })

      await galleryApi.uploadPhoto({
        photoId: photo.id,
        image: payload.file[0],
      })

      if (payload.albums)
        await galleryApi.managePhotoAlbums({
          photoId: photo.id,
          albumIds: payload.albums,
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

  async function deletePhoto(photoId: string) {
    try {
      await galleryApi.deletePhoto({ photoId })
      queryClient.invalidateQueries({ queryKey: ['photos'] })

      return {
        success: true,
        message: 'Foto deletada com sucesso',
      }
    } catch (error) {
      return {
        error: true,
        message: 'Erro ao deletar foto',
        details: error,
      }
    }
  }

  async function updatePhotoAlbumsList(photoId: string, albumIds: string[]) {
    try {
      await galleryApi.managePhotoAlbums({ photoId, albumIds })
      queryClient.invalidateQueries({ queryKey: ['photos'] })
      queryClient.invalidateQueries({ queryKey: ['photo', photoId] })

      return {
        success: true,
        message: 'Álbum da foto alterado com sucesso',
      }
    } catch (error) {
      return {
        error: true,
        message: 'Erro ao alterar álbum da foto',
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
    deletePhoto,
    updatePhotoAlbumsList,
  }
}
