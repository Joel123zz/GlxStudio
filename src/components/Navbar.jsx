import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function Navbar() {

    return (

        <Box>
            <Button component={Link} to='/ProyectosDestacados' sx={{ color: '#ffff' }}>Proyectos</Button>
        </Box>






    )
}

export default Navbar