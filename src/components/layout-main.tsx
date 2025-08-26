import { Outlet } from 'react-router'
import { MainHeader } from './main-header'
import { MainContent } from './main-content'

export function LayoutMain() {
  return (
    <>
      <MainHeader className="mt-9" />
      <MainContent className="my-4">
        <Outlet />
      </MainContent>
    </>
  )
}
