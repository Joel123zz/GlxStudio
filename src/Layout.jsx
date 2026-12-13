import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Contacto from './components/Contacto'


function Layout() {
    return (
        <>
            <Navbar />
            <Outlet />
            <Contacto />
            <Footer />
        </>
    )
}

export default Layout