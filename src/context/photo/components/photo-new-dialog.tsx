import { useMemo, useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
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
import Image from '../../../components/image'

import InputText from '../../../components/input-text'
import Text from '../../../components/text'
import {
  AlbumsListSelectable,
  AlbumsListSelectableVariants,
} from '../../album/components/albums-list-selectable'
import { useAlbums } from '../../album/hooks/use-albums'
import { photoNewSchema, type IPhotoNewSchema } from '../photo-schema'
import { InputSingleFile } from '../../../components/input-single-file'
import type { Album } from '../../album/models/album'
import { usePhoto } from '../hooks/use-photo'
import { toast } from 'sonner'

interface PhotoNewDialogProps {
  children: React.ReactNode
}

export function PhotoNewDialog(props: PhotoNewDialogProps) {
  const { children } = props
  const { createPhoto } = usePhoto()
  const { albums, albumsDictionary, isLoading: isLoadingAlbums } = useAlbums()

  const [isPhotoNewPending, startPhotoNewTransition] = useTransition()

  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const {
    handleSubmit,
    register,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(photoNewSchema),
  })

  const handleCheckedItems = (items: Album[]) => {
    setValue(
      `albums`,
      items.map((item) => item.id),
    )
  }

  const selectedAlbums = watch(`albums`)
  const selectedAlbumsMapper = useMemo(() => {
    if (!selectedAlbums) return []
    return selectedAlbums.map((id) => albumsDictionary[id])
  }, [albumsDictionary, selectedAlbums])

  function clearForm() {
    reset({
      albums: [],
      title: '',
      file: '',
    })
  }

  function toogleDialogOpen(value: boolean) {
    setIsDialogOpen(value)

    if (value == false) {
      clearForm()
    }
  }

  const onSubmit = (payload: IPhotoNewSchema) => {
    startPhotoNewTransition(async () => {
      const result = await createPhoto(payload)
      toast[result.error ? 'error' : 'success'](result.message)

      if (result.success) {
        toogleDialogOpen(false)
      }
    })
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={toogleDialogOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogOverlay />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            <Text variant="heading-medium">Nova foto</Text>
          </DialogTitle>
          <DialogDescription />
        </DialogHeader>

        <DialogBody className="h-fit">
          <form
            className="grid grid-rows-[auto_1fr_auto] gap-6 h-full"
            id="photo-new-form"
            onSubmit={handleSubmit(onSubmit)}
          >
            <InputText placeholder="Titulo" {...register('title')} error={errors.title?.message} />

            <InputSingleFile
              allowedExtensions={['jpg', 'jpeg', 'png']}
              maxFileSizeInMB={50}
              previewComponentMap={{
                ['jpg']: (props) => (
                  <Image src={props.src} alt={props.file.name} className="max-h-70 max-w-80" />
                ),
                ['jpeg']: (props) => (
                  <Image src={props.src} alt={props.file.name} className="max-h-70 max-w-80" />
                ),
                ['png']: (props) => (
                  <Image src={props.src} alt={props.file.name} className="max-h-70 max-w-80" />
                ),
              }}
              value={watch('file') as unknown as FileList}
              handleRemoveFile={() => setValue('file', null)}
              {...register('file')}
              error={errors.file?.message as string}
            />

            <AlbumsListSelectable
              isLoading={isLoadingAlbums}
              albums={albums}
              checkedAlbums={selectedAlbumsMapper}
              handleChangeCheckedlist={handleCheckedItems}
              ViewComponent={AlbumsListSelectableVariants.ButtonVariant.View}
              SkeletonComponent={AlbumsListSelectableVariants.ButtonVariant.Skeleton}
            />
          </form>
        </DialogBody>

        <DialogBottom>
          <DialogClose asChild disabled={isPhotoNewPending}>
            <Button variant="secondary">Cancelar</Button>
          </DialogClose>

          <Button
            disabled={isPhotoNewPending}
            variant="primary"
            type="submit"
            form="photo-new-form"
          >
            {isPhotoNewPending ? 'Adicionando...' : 'Adicionar'}
          </Button>
        </DialogBottom>
      </DialogContent>
    </Dialog>
  )
}
