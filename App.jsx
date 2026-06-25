import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import Solutions from './pages/Solutions'
import Cases from './pages/Cases'
import Contact from './pages/Contact'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index          element={<Home />} />
          <Route path="services"  element={<Services />} />
          <Route path="solutions" element={<Solutions />} />
          <Route path="cases"     element={<Cases />} />
          <Route path="contact"   element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
