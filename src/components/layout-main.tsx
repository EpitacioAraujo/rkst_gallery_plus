import { Outlet } from 'react-router'
import { MainHeader } from './main-header'

export function LayoutMain() {
  return (
    <>
      <MainHeader className="mt-9" />
      <Outlet />
    </>
  )
}
