import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Home from './Home'
import Services from './Services'
import Solutions from './Solutions'
import Cases from './Cases'
import Contact from './Contact'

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
