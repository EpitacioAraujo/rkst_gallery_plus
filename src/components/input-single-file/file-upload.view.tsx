import { useCallback } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { Icons } from '../icons'
import Text from '../text'
import type { FileFieldProps } from './types'
import { toast } from 'sonner'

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

interface Props extends FileFieldProps, VariantProps<typeof inputSingleFileVariants> {}

export const InputSingleFileView = (props: Props) => {
  const { size, allowedExtensions, maxFileSizeInMB, onChange, value, ...inputProps } = props

  const handleInputFile = useCallback(
    (ev: React.ChangeEvent<HTMLInputElement>) => {
      if (!onChange) return

      const file = ev.target.files?.[0]

      if (!file) {
        toast.error('Nenhum arquivo encontrado')
        return
      }

      const fileExtension = file.name.split('.').pop()?.toLowerCase()

      if (!fileExtension) {
        toast.error('Arquivo não possui extensão')
        return
      }

      if (!allowedExtensions.includes(fileExtension)) {
        toast.error(`Tipo de arquivo não permitido (${allowedExtensions.join(', ')})`)
        return
      }

      if (file.size > maxFileSizeInMB * 1024 * 1024) {
        toast.error(`Tamanho do arquivo excede o limite de ${maxFileSizeInMB}MB`)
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
          defaultValue={value as undefined}
          {...inputProps}
          onChange={handleInputFile}
        />

        <div className={inputSingleFileVariants({ size })}>
          <Icons.UploadFile className="w-10 h-10 fill-placeholder" />

          <Text variant="label-medium" className="text-placeholder">
            Arraste o arquivo aqui
            <br />
            ou clique para selecionar
          </Text>
        </div>
      </div>
    </div>
  )
}
