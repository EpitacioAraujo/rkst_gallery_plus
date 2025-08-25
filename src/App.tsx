import { useMemo } from 'react'
import Image from './components/image'
import InputSingleFile from './components/input-single-file'
import { useForm } from 'react-hook-form'
import {
  Dialog,
  DialogBody,
  DialogBottom,
  DialogContent,
  DialogHeader,
  DialogOverlay,
  DialogTrigger,
} from './components/dialog'
import Text from './components/text'
import Button from './components/button'

export default function App() {
  const form = useForm()

  const watchedFile = form.watch('file')

  const imageSrc = useMemo(() => {
    const file = watchedFile?.[0]
    return file instanceof File ? URL.createObjectURL(file) : undefined
  }, [watchedFile])

  return (
    <div>
      <InputSingleFile
        file={form.watch('file')?.[0]}
        handleRemoveFile={() => form.setValue('file', undefined)}
        allowedExtensions={['png', 'jpg', 'jpeg', 'webp', 'svg']}
        maxFileSizeInMB={50}
        {...form.register('file')}
        previewWith={<Image src={imageSrc} />}
      />

      <Dialog>
        <DialogOverlay />
        <DialogTrigger asChild>
          <Button>Open Dialog</Button>
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <Text variant="heading-medium">My dialooog</Text>
          </DialogHeader>

          <DialogBody>
            <Text>teste modal</Text>
          </DialogBody>

          <DialogBottom>
            <Button>Close</Button>
            <Button>Save</Button>
          </DialogBottom>
        </DialogContent>
      </Dialog>
    </div>
  )
}
