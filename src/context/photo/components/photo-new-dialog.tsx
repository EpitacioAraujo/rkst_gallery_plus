import { useMemo, useState } from 'react'
import Button from '../../../components/button'
import {
  Dialog,
  DialogBody,
  DialogBottom,
  DialogContent,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
} from '../../../components/dialog'
import Image from '../../../components/image'
import InputSingleFile from '../../../components/input-single-file'
import InputText from '../../../components/input-text'
import Text from '../../../components/text'
import { useForm } from 'react-hook-form'
import {
  AlbumsListSelectable,
  AlbumsListSelectableVariants,
} from '../../album/components/albums-list-selectable'
import type { Album } from '../../album/models/album'
import { DialogClose } from '@radix-ui/react-dialog'

interface PhotoNewDialogProps {
  trigger: React.ReactNode
}

export function PhotoNewDialog(props: PhotoNewDialogProps) {
  const { trigger } = props

  const albums: Album[] = [
    {
      id: '1',
      title: 'Album 1',
    },
    {
      id: '2',
      title: 'Album 2',
    },
  ]

  const isLoading = false

  const [checkedAlbums, setCheckedAlbums] = useState<Album[]>([])

  const { register, setValue, watch } = useForm()

  const watchedFile = watch('file')
  const file = useMemo(() => watchedFile?.[0], [watchedFile])

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogOverlay />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            <Text variant="heading-medium">Nova foto</Text>
          </DialogTitle>
        </DialogHeader>

        <DialogBody className="flex flex-col gap-6">
          <InputText placeholder="Titulo" {...register('title')} />

          <InputSingleFile
            allowedExtensions={['jpg', 'jpeg', 'png']}
            maxFileSizeInMB={50}
            file={file}
            previewComponentMap={{
              ['jpg']: (props) => (
                <Image src={URL.createObjectURL(props.file)} alt={props.file.name} />
              ),
              ['jpeg']: (props) => (
                <Image src={URL.createObjectURL(props.file)} alt={props.file.name} />
              ),
              ['png']: (props) => (
                <Image src={URL.createObjectURL(props.file)} alt={props.file.name} />
              ),
            }}
            {...register('file')}
            handleRemoveFile={() => setValue('file', null)}
            hiddenFileActions
          />

          <AlbumsListSelectable
            isLoading={isLoading}
            albums={albums}
            checkedAlbums={checkedAlbums}
            handleChangeCheckedlist={setCheckedAlbums}
            ViewComponent={AlbumsListSelectableVariants.ButtonVariant.View}
            SkeletonComponent={AlbumsListSelectableVariants.ButtonVariant.Skeleton}
          />
        </DialogBody>

        <DialogBottom>
          <DialogClose>
            <Button variant="secondary">Cancelar</Button>
          </DialogClose>
          <Button variant="primary">Adicionar</Button>
        </DialogBottom>
      </DialogContent>
    </Dialog>
  )
}
