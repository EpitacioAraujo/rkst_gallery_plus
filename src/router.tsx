import { BrowserRouter, Route, Routes } from 'react-router'
import { Home } from './pages/Home'
import { LayoutMain } from './components/layout-main'
import { Photo } from './pages/Photo'
import { TesteZone } from './pages/TesteZone'

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/teste" element={<TesteZone />} />
        <Route element={<LayoutMain />}>
          <Route path="/" element={<Home />} />
          <Route path="/photo/:id" element={<Photo />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
