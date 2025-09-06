import { useQueryClient } from '@tanstack/react-query'
import { api } from '../../../helpers/api'
import type { IAlbumNewSchema } from '../album-schema'

export function useAlbum() {
  const queryClient = useQueryClient()

  async function createAlbum(payload: IAlbumNewSchema) {
    try {
      await api.post(`/albums`, {
        title: payload.title,
      })

      queryClient.invalidateQueries({ queryKey: ['albums'] })

      return {
        success: true,
        message: 'Álbum criado com sucesso',
      }
    } catch (error) {
      return {
        error: true,
        message: 'Erro ao criar foto',
        details: error,
      }
    }
  }

  return { createAlbum }
}
