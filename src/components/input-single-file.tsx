import { tv, type VariantProps } from 'tailwind-variants'
import Icon from './icon'
import Text from './text'
import { Icons } from './icons'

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
  error?: React.ReactNode
}

const InputSingleFileComponent = (props: InputSingleFileComponentProps) => {
  const { size, error, ...inputProps } = props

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
          Erro na imagem
        </Text>
      )}
    </div>
  )
}

interface ShowFileComponentProps {
  file: File
  handleRemoveFile: () => void
}

const ShowFileComponent = (props: ShowFileComponentProps) => {
  const { file, handleRemoveFile } = props

  return (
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
  )
}

interface InputSingleFileProps
  extends InputSingleFileComponentProps,
    Omit<ShowFileComponentProps, 'file'> {
  file?: File
}

export default function InputSingleFile(props: InputSingleFileProps) {
  const { file, handleRemoveFile, ...inputProps } = props

  console.log(file)

  if (file) return <ShowFileComponent file={file} handleRemoveFile={handleRemoveFile} />

  return <InputSingleFileComponent {...inputProps} />
}
