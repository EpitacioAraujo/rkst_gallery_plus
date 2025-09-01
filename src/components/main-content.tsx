import { memo } from 'react'

interface MainContentProps extends React.ComponentPropsWithoutRef<'main'> {}

const Component = (props: MainContentProps) => {
  const { children, ...rest } = props

  return <main {...rest}>{children}</main>
}

export const MainContent = memo(Component)
