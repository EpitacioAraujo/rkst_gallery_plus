import { tv, type VariantProps } from 'tailwind-variants'
import Icon from './icon'
import Text from './text'
import type React from 'react'

export const inpuTextContainerVariants = tv({
  base: 'flex flex-col gap-1',
})

export const inputTextWrapperVariants = tv({
  base: `
    border border-solid border-border-primary
    focus:border-border-active bg-transparent
    rounded flex items-center gap-3
  `,
  variants: {
    size: {
      md: `h-10 p-3`,
    },
    disabled: {
      true: `opacity-50 pointer-events-none`,
    },
  },
  defaultVariants: {
    size: 'md',
    disabled: false,
  },
})

export const inputTextInputVariants = tv({
  base: `
    bg-transparent outline-none placeholder:text-placeholder
    text-accent-paragraph flex-1
  `,
})

export const inputTextIconVariants = tv({
  base: `
    fill-placeholder
  `,
  variants: {
    size: {
      md: `w-6 h-6`,
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

interface IInputTextProps
  extends VariantProps<typeof inputTextWrapperVariants>,
    Omit<React.ComponentProps<'input'>, 'size' | 'disabled'> {
  icon?: React.ComponentProps<typeof Icon>['svg']
  error?: React.ReactNode | string
}

export default function InputText(props: IInputTextProps) {
  const { size, disabled, icon, error, ...inputProps } = props
  return (
    <div className={inpuTextContainerVariants()}>
      <div className={inputTextWrapperVariants({ size, disabled })}>
        {icon && <Icon svg={icon} className={inputTextIconVariants({ size })} />}
        <input className={inputTextInputVariants()} {...inputProps} />
      </div>

      {error && (
        <Text variant="label-small" className="text-accent-red">
          {error}
        </Text>
      )}
    </div>
  )
}
