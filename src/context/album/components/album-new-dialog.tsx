import { useForm } from 'react-hook-form'
import Button from '../../../components/button'
import {
  Dialog,
  DialogBody,
  DialogBottom,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
} from '../../../components/dialog'
import InputText from '../../../components/input-text'
import Text from '../../../components/text'
import { zodResolver } from '@hookform/resolvers/zod'
import { AlbumSchema, type IAlbumNewSchema } from '../album-schema'
import { useState } from 'react'
import { useAlbum } from '../hooks/use-album'
import { toast } from 'sonner'

interface AlbumNewDialogProps {
  trigger: React.ReactNode
}

export function AlbumNewDialog(props: AlbumNewDialogProps) {
  const { trigger } = props

  const [isOpen, setIsOpen] = useState(false)
  const { createAlbum } = useAlbum()

  const form = useForm({
    resolver: zodResolver(AlbumSchema),
  })

  const handleToggleOpen = (value: boolean) => {
    setIsOpen(value)

    if (!value) {
      form.reset()
    }
  }

  const handleSubmit = async (data: IAlbumNewSchema) => {
    const result = await createAlbum(data)
    toast[result.error ? 'error' : 'success'](result.message)

    if (result.success) {
      handleToggleOpen(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleToggleOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogOverlay />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            <Text variant="heading-medium">Novo álbum</Text>
          </DialogTitle>
          <DialogDescription />
        </DialogHeader>

        <DialogBody className="flex flex-col gap-6 w-100">
          <form onSubmit={form.handleSubmit(handleSubmit)} id="album-new-form">
            <InputText
              placeholder="Titulo"
              error={form.formState.errors.title?.message}
              {...form.register('title')}
            />
          </form>
        </DialogBody>

        <DialogBottom>
          <DialogClose asChild>
            <Button variant="secondary">Cancelar</Button>
          </DialogClose>

          <Button variant="primary" form="album-new-form" type="submit">
            Adicionar
          </Button>
        </DialogBottom>
      </DialogContent>
    </Dialog>
  )
}
