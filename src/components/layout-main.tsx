import { Outlet } from 'react-router'
import { MainHeader } from './main-header'
import { MainContent } from './main-content'

export function LayoutMain() {
  return (
    <>
      <MainHeader className="mt-9 w-full max-w-screen-lg mx-auto" />
      <MainContent className="mt-9 w-full max-w-screen-lg mx-auto">
        <Outlet />
      </MainContent>
    </>
  )
}
