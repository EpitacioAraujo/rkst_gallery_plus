import * as DialogPrimitive from '@radix-ui/react-dialog'
import Card from './card'
import classNames from 'classnames'
import ButtonIcon from './button-icon'
import { Icons } from './icons'
import Divider from './divider'
import cx from 'classnames'

export const Dialog = DialogPrimitive.Root

export const DialogTrigger = DialogPrimitive.Trigger

export const DialogClose = DialogPrimitive.Close

export const DialogTitle = DialogPrimitive.Title

export const DialogDescription = DialogPrimitive.Description

interface DialogOverlayInterface extends React.ComponentProps<typeof DialogPrimitive.Overlay> {}

export function DialogOverlay(props: DialogOverlayInterface) {
  const { className, ...rest } = props

  return (
    <DialogPrimitive.Overlay
      className={classNames(
        `
          fixed inset-0 z-[50] bg-background-secondary/60 
          backdrop-blur-sm
          data-[state=open]:animate-in
          data-[state=open]:fade-in-0
          data-[state=closed]:animate-out
          data-[state=closed]:fade-out-0
        `,
        className,
      )}
      {...rest}
    />
  )
}

interface DialogContentProps extends React.ComponentProps<typeof DialogPrimitive.Content> {}

export function DialogContent(props: DialogContentProps) {
  const { children, ref, className, ...rest } = props

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Content
        ref={ref}
        className={classNames(
          `
            fixed left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] z-[60]
            data-[state=open]:animate-in
            data-[state=open]:fade-in-0
            data-[state=open]:slide-in-from-bottom-[48%]
            data-[state=closed]:animate-out
            data-[state=closed]:fade-out-0
            data-[state=closed]:slide-out-to-bottom-[48%]
          `,
          className,
        )}
        {...rest}
      >
        <Card size="lg" variant="primary" className="w-full max-w-[100rem] max-h-[90vh]">
          {children}
        </Card>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

interface DialogHeaderProps extends React.ComponentProps<'div'> {}

export function DialogHeader(props: DialogHeaderProps) {
  const { children } = props

  return (
    <>
      <div
        className={`
        flex items-center justify-between
        border-b border-b-border-secondary
        `}
      >
        {children}

        <DialogClose asChild>
          <ButtonIcon icon={Icons.X} variant="ghost" />
        </DialogClose>
      </div>

      <Divider />
    </>
  )
}

interface DialogBodyProps extends React.ComponentProps<'div'> {}

export function DialogBody(props: DialogBodyProps) {
  const { children, className, ...rest } = props

  return (
    <div className={cx(`py-4`, className)} {...rest}>
      {children}
    </div>
  )
}

interface DialogBottomProps extends React.ComponentProps<'div'> {}

export function DialogBottom(props: DialogBottomProps) {
  const { children } = props

  return (
    <>
      <Divider />

      <div
        className={`
          mt-4 flex items-center justify-end gap-4
        `}
      >
        {children}
      </div>
    </>
  )
}
