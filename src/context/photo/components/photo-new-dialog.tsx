import { useEffect, useMemo, useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Button from '../../../components/button'
import {
  Dialog,
  DialogBody,
  DialogBottom,
  DialogClose,
  DialogContent,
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

  const onSubmit = (payload: IPhotoNewSchema) => {
    startPhotoNewTransition(async () => {
      await createPhoto(payload)
      setIsDialogOpen(false)
    })
  }

  useEffect(() => {
    return () => {
      reset({
        albums: [],
        title: '',
        file: '',
      })
    }
  }, [reset])

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogOverlay />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            <Text variant="heading-medium">Nova foto</Text>
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            className="flex flex-col gap-6"
            id="photo-new-form"
            onSubmit={handleSubmit(onSubmit)}
          >
            <InputText placeholder="Titulo" {...register('title')} error={errors.title?.message} />

            <InputSingleFile
              allowedExtensions={['jpg', 'jpeg', 'png']}
              maxFileSizeInMB={50}
              previewComponentMap={{
                ['jpg']: (props) => <Image src={props.src} alt={props.file.name} />,
                ['jpeg']: (props) => <Image src={props.src} alt={props.file.name} />,
                ['png']: (props) => <Image src={props.src} alt={props.file.name} />,
              }}
              value={watch('file') as unknown as FileList}
              {...register('file')}
              handleRemoveFile={() => setValue('file', null)}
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
