interface MainContentProps extends React.ComponentPropsWithoutRef<'main'> {}

export function MainContent(props: MainContentProps) {
  const { children, ...rest } = props

  return <main {...rest}>{children}</main>
}
