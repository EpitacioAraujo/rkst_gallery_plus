import { BrowserRouter, Route, Routes } from 'react-router'
import { Home } from './pages/Home'
import { LayoutMain } from './components/layout-main'
import { Photo } from './pages/Photo'

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LayoutMain />}>
          <Route path="/" element={<Home />} />
          <Route path="/photos/:id" element={<Photo />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
