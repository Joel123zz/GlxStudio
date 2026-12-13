import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import SobreMi from './SobreMi'
import ProyectosDestacados from './ProyectosDestacados'
import Software from './Software'
import Comentarios from './Comentarios'
import Contacto from './Contacto'
import Footer from '../components/Footer'



function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SobreMi />
      <ProyectosDestacados />
      <Software />
      <Comentarios />
      <Contacto />
      <Footer />
    </>
  )
}

export default Home