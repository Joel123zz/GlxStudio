import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import SobreMi from './pages/SobreMi'
import ProyectosDestacados from './pages/ProyectosDestacados'
import Contacto from './pages/Contacto'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/SobreMi" element={<SobreMi />} />
        <Route path="/ProyectosDestacados" element={<ProyectosDestacados />} />
        <Route path="/Contacto" element={<Contacto />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
