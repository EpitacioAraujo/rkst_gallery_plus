import { z, type Infer } from '../../libs/zod'

export const photoNewSchema = z.object({
  title: z.string().min(2).max(255),
  file: z
    .any()
    .refine((file) => file instanceof FileList, {
      message: 'Você deve enviar um arquivo',
    })
    .refine((file) => file?.length === 1, {
      message: 'Você deve enviar um arquivo',
    }),
  albums: z.array(z.string()).optional(),
})

export type IPhotoNewSchema = Infer<typeof photoNewSchema>
