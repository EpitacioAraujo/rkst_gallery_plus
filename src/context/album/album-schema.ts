import { z, type Infer } from '../../libs/zod'

export const AlbumSchema = z.object({
  title: z.string().min(1, 'Campo obrigatório').max(255, 'Máximo de 255 caracteres'),
})

export type IAlbumNewSchema = Infer<typeof AlbumSchema>
