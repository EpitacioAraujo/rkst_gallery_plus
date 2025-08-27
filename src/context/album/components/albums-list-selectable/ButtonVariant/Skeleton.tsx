import Skeleton from '../../../../../components/skeleton'

export function AlbumsListSelectableButtonSkeleton() {
  return (
    <ul>
      {Array.from({ length: 3 }).map((_, index) => (
        <li key={`album-button-skeleton-${index}`}>
          <Skeleton className="h-12 rounded border border-border-primary" />
        </li>
      ))}
    </ul>
  )
}
