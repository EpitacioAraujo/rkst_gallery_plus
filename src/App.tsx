import InputSingleFile from './components/input-single-file'
import { useForm } from 'react-hook-form'

export default function App() {
  const form = useForm()

  return (
    <div>
      <InputSingleFile
        {...form.register('file')}
        file={form.watch('file')?.[0]}
        handleRemoveFile={() => form.setValue('file', undefined)}
      />
    </div>
  )
}
