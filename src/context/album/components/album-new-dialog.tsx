import Button from '../../../components/button'
import {
  Dialog,
  DialogBody,
  DialogBottom,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
} from '../../../components/dialog'
import InputText from '../../../components/input-text'
import Text from '../../../components/text'

interface AlbumNewDialogProps {
  trigger: React.ReactNode
}

export function AlbumNewDialog(props: AlbumNewDialogProps) {
  const { trigger } = props

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogOverlay />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            <Text variant="heading-medium">Novo álbum</Text>
          </DialogTitle>
        </DialogHeader>

        <DialogBody className="flex flex-col gap-6">
          <InputText placeholder="Titulo" />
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
