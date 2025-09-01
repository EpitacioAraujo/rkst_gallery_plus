import { memo } from 'react'
import Container from './container'

interface MainContentProps extends React.ComponentPropsWithoutRef<'main'> {}

const Component = (props: MainContentProps) => {
  const { children, ...rest } = props

  return <Container {...rest}>{children}</Container>
}

export const MainContent = memo(Component)
