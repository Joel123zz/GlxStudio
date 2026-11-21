import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function Navbar() {

    return (

        <AppBar sx={{
            padding: '15px',
            backgroundColor: '#461347',
        }}>
            <Container maxWidth='lg' sx={{
                display: 'flex',
                justifyContent: 'space-evenly',
            }}>

                <Box sx={{
                    display: 'flex',
                    alignItems: 'Center',
                }}>

                    <Typography sx={{
                        fontWeight: '',
                        fontFamily: 'Times New Roman',
                        fontSize: '25px',
                    }}>
                        Glx
                    </Typography>

                    <Typography sx={{
                        fontWeight: '',
                        fontFamily: 'Times New Roman',
                        fontSize: '25px',
                        color: '#e386f0',
                    }}>
                        Studio
                    </Typography>

                </Box>

                <Box>
                    <Button component={Link} to='/' sx={{ color: '#1f2440' }}>Inicio</Button>
                    <Button component={Link} to='/servicios' sx={{ color: '#1f2440' }}>Sobre mi</Button>
                    <Button component={Link} to='/quienes-somos' sx={{ color: '#1f2440' }}>Ilustraciones</Button>
                    <Button component={Link} to='/proyectos' sx={{ color: '#1f2440' }}>Software</Button>
                    <Button component={Link} to='/tecnologias' sx={{ color: '#1f2440' }}>Comentarios</Button>
                </Box>

                <Box>
                    <Button component={Link} to='/contacto' variant='contained'
                        sx={{
                            ml: 2,
                            backgroundColor:'#7c4dff00',
                            textTransform: 'none',
                            borderRadius: 4
                        }}>
                            Hablemos
                        </Button>
                </Box>

            </Container>

        </AppBar>






    )
}

export default Navbar