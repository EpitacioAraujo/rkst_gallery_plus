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

interface InputSingleFileProps
  extends VariantProps<typeof inputSingleFileVariants>,
    Omit<React.ComponentProps<'input'>, 'size'> {}

export default function InputSingleFile(props: InputSingleFileProps) {
  const { size, ...inputProps } = props

  return (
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
  )
}
