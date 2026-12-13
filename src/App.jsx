import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Home from './pages/Home'
import SobreMi from './pages/SobreMi'
import ProyectosDestacados from './pages/ProyectosDestacados'
import Contacto from './components/Contacto'
import Software2 from './components/Software2'
import SobreMi2 from './components/SobreMi2'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/SobreMi" element={<SobreMi />} />
        <Route path="/ProyectosDestacados" element={<ProyectosDestacados />} />
        <Route path="/Contacto" element={<Contacto />} />
        <Route path="/Software2" element={<Software2 />} />
        <Route path="/SobreMi2" element={<SobreMi2 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
