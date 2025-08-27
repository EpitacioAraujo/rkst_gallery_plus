import { tv, type VariantProps } from 'tailwind-variants'
import Icon from './icon'
import Text from './text'
import { Icons } from './icons'
import { useCallback, useState } from 'react'

export const inputSingleFileVariants = tv({
  base: `
    flex flex-col items-center justify-center w-full
    border border-solid border-border-primary
    group-hover:border-border-active transition
    rounded-md
  `,
  variants: {
    size: {
      md: `p-5 gap-6`,
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

interface InputSingleFileComponentProps
  extends VariantProps<typeof inputSingleFileVariants>,
    Omit<React.ComponentProps<'input'>, 'size'> {
  allowedExtensions: string[]
  maxFileSizeInMB: number
  error?: React.ReactNode
}

const InputSingleFileComponent = (props: InputSingleFileComponentProps) => {
  const {
    size,
    error: propError,
    allowedExtensions,
    maxFileSizeInMB,
    onChange,
    ...inputProps
  } = props

  const [error, setError] = useState(propError)

  const handleInputFile = useCallback(
    (ev: React.ChangeEvent<HTMLInputElement>) => {
      if (!onChange) return

      const file = ev.target.files?.[0]

      if (!file) {
        setError('Nenhum arquivo encontrado')
        return
      }

      const fileExtension = file.name.split('.').pop()?.toLowerCase()

      if (!fileExtension) {
        setError('Arquivo não possui extensão')
        return
      }

      if (!allowedExtensions.includes(fileExtension)) {
        setError(`Tipo de arquivo não permitido (${allowedExtensions.join(', ')})`)
        return
      }

      if (file.size > maxFileSizeInMB * 1024 * 1024) {
        setError(`Tamanho do arquivo excede o limite de ${maxFileSizeInMB}MB`)
        return
      }

      onChange(ev)
    },
    [allowedExtensions, maxFileSizeInMB, onChange],
  )

  return (
    <div className="flex flex-col gap-3">
      <div className="w-full relative group cursor-pointer">
        <input
          type="file"
          name="file"
          className={`
            absolute top-0 right-0 w-full h-full
            opacity-0 cursor-pointer
          `}
          {...inputProps}
          onChange={handleInputFile}
        />

        <div className={inputSingleFileVariants({ size })}>
          <Icon svg={Icons.UploadFile} className="w-10 h-10 fill-placeholder" />

          <Text variant="label-medium" className="text-placeholder">
            Arraste o arquivo aqui
            <br />
            ou clique para selecionar
          </Text>
        </div>
      </div>

      {error && (
        <Text color="red" variant="label-small">
          {error}
        </Text>
      )}
    </div>
  )
}

interface ShowFileComponentProps {
  file: File
  fileType: string
  previewComponentMap?: Record<string, React.ComponentType<{ fileType: string; file: File }>>
  handleRemoveFile: () => void
  hiddenFileActions?: boolean
}

const ShowFileComponent = (props: ShowFileComponentProps & { allowedExtensions: string[] }) => {
  const {
    file,
    fileType,
    handleRemoveFile,
    previewComponentMap,
    allowedExtensions,
    hiddenFileActions,
  } = props
  const isAcceptableType = allowedExtensions.includes(fileType)
  const PreviewComponent = isAcceptableType ? previewComponentMap?.[fileType] : undefined

  return (
    <>
      {PreviewComponent ? <PreviewComponent fileType={fileType} file={file} /> : null}

      {!hiddenFileActions && (
        <div
          className={`
          flex items-center gap-2 p-2
          border border-solid border-border-primary rounded-md
        `}
        >
          <Icon svg={Icons.Image} className="w-10 h-10 fill-placeholder" />

          <div className="flex flex-col">
            <Text variant="label-medium">{file.name}</Text>

            <button
              type="button"
              onClick={handleRemoveFile}
              className={`p-0 m-0 cursor-pointer w-min truncate`}
            >
              <Text variant="label-small" color="red" className="hover:underline">
                Remover imagem
              </Text>
            </button>
          </div>
        </div>
      )}
    </>
  )
}

interface InputSingleFileProps
  extends InputSingleFileComponentProps,
    Omit<ShowFileComponentProps, 'file' | 'fileType'> {
  file?: File
  handleRemoveFile: () => void
  previewComponentMap: Record<string, React.ComponentType<{ fileType: string; file: File }>>
}

export default function InputSingleFile(props: InputSingleFileProps) {
  const {
    file,
    handleRemoveFile,
    previewComponentMap,
    allowedExtensions,
    hiddenFileActions,
    ...inputProps
  } = props

  if (file) {
    const fileType = file.name.split('.').pop()?.toLowerCase() || ''
    return (
      <ShowFileComponent
        file={file}
        fileType={fileType}
        previewComponentMap={previewComponentMap}
        handleRemoveFile={handleRemoveFile}
        allowedExtensions={allowedExtensions}
        hiddenFileActions={hiddenFileActions}
      />
    )
  }

  return <InputSingleFileComponent allowedExtensions={allowedExtensions} {...inputProps} />
}
