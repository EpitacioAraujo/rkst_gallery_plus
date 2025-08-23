import { useMemo } from 'react'
import Image from './components/image'
import InputSingleFile from './components/input-single-file'
import { useForm } from 'react-hook-form'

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
    </div>
  )
}
