import Button from '../../../components/button'
import { Icons } from '../../../components/icons'
import Skeleton from '../../../components/skeleton'

function PhotoNavigatorSkeleton() {
  return (
    <div className="flex flex-row gap-2">
      <Skeleton className="h-10 w-8" />

      <Skeleton className="h-10 w-32" />
    </div>
  )
}

interface PhotoNavigatorViewProps {
  onPreview: () => void
  onNext: () => void
  withoutPreview?: boolean
  withoutNext?: boolean
}

function PhotoNavigatorView(props: PhotoNavigatorViewProps) {
  const { onPreview, onNext, withoutPreview, withoutNext } = props

  return (
    <div className="flex flex-row gap-2">
      <Button
        variant="secondary"
        onClick={!withoutPreview ? onPreview : undefined}
        disabled={withoutPreview}
      >
        <Icons.ChevronLeft className="fill-accent-paragraph"></Icons.ChevronLeft>
      </Button>

      <Button
        variant="secondary"
        icon={Icons.ChevronRight}
        onClick={!withoutNext ? onNext : undefined}
        disabled={withoutNext}
      >
        Próxima imagem
      </Button>
    </div>
  )
}

interface PhotoNavigatorProps extends PhotoNavigatorViewProps {
  isLoading?: boolean
}

export function PhotoNavigator(props: PhotoNavigatorProps) {
  const { isLoading, ...rest } = props

  if (isLoading) return <PhotoNavigatorSkeleton />

  return <PhotoNavigatorView {...rest} />
}
