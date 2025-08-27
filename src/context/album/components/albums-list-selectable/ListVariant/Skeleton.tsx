import Skeleton from '../../../../../components/skeleton'

export function AlbumsListSelectableListSkeleton() {
  return (
    <ul>
      {Array.from({ length: 3 }).map((_, index) => (
        <li key={`album-list-skeleton-${index}`}>
          <Skeleton className="h-12" />
        </li>
      ))}
    </ul>
  )
}
