import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import SobreMi from './SobreMi'
import ProyectosDestacados from './ProyectosDestacados'
import Software from './Software'
import Comentarios from './Comentarios'




function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SobreMi />
      <ProyectosDestacados />
      <Software />
      <Comentarios />
    </>
  )
}

export default Home