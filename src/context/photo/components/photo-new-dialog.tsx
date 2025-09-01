import { useMemo } from 'react'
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

interface PhotoNewDialogProps {
  children: React.ReactNode
}

export function PhotoNewDialog(props: PhotoNewDialogProps) {
  const { children } = props

  const { albums, isLoading: isLoadingAlbums } = useAlbums()

  const {
    handleSubmit,
    register,
    setValue,
    watch,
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
    return albums.filter((album) => selectedAlbums.includes(album.id))
  }, [albums, selectedAlbums])

  const onSubmit = (data: IPhotoNewSchema) => {
    console.log(data)
  }

  return (
    <Dialog>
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
          <DialogClose asChild>
            <Button variant="secondary">Cancelar</Button>
          </DialogClose>

          <Button variant="primary" type="submit" form="photo-new-form">
            Adicionar
          </Button>
        </DialogBottom>
      </DialogContent>
    </Dialog>
  )
}
