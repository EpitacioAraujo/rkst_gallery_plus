import { AlbumsListSelectableListView } from './ListVariant/View'
import { AlbumsListSelectableListSkeleton } from './ListVariant/Skeleton'
import { AlbumsListSelectableButtonView } from './ButtonVariant/View'
import { AlbumsListSelectableButtonSkeleton } from './ButtonVariant/Skeleton'

import { AlbumsListSelectable as Core } from './core'

export const AlbumsListSelectable = Core

export const AlbumsListSelectableVariants = {
  ListVariant: {
    View: AlbumsListSelectableListView,
    Skeleton: AlbumsListSelectableListSkeleton,
  },
  ButtonVariant: {
    View: AlbumsListSelectableButtonView,
    Skeleton: AlbumsListSelectableButtonSkeleton,
  },
}
