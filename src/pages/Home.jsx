import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import SobreMi from './SobreMi'
import ProyectosDestacados from './ProyectosDestacados'



function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SobreMi />
      <ProyectosDestacados />
      
    </>
  )
}

export default Home