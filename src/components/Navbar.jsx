import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function Navbar() {

    return (

        <AppBar sx={{
            padding: '15px',
            backgroundColor: 'rgb(19, 12, 50)',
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
                        color: 'rgb(181, 135, 246)',
                    }}>
                        Studio
                    </Typography>

                </Box>

                <Box>
                    <Button component={Link} to='../components/Hero' sx={{
                        color: '#fff',
                        borderRadius: '30px',

                        "&:hover": {
                            backgroundColor: 'rgb(181, 135, 246)',
                            color: 'black',
                        }
                    }}>Inicio</Button>
                    <Button component={Link} to='/SobreMi' sx={{
                        color: '#fff',
                        borderRadius: '30px',

                        "&:hover": {
                            backgroundColor: 'rgb(181, 135, 246)',
                            color: 'black',
                        }
                    }}>Sobre mi</Button>
                    <Button component={Link} to='/quienes-somos' sx={{
                        color: '#fff',
                        borderRadius: '30px',

                        "&:hover": {
                            backgroundColor: 'rgb(181, 135, 246)',
                            color: 'black',
                        }
                    }}>Ilustraciones</Button>
                    <Button component={Link} to='/proyectos' sx={{
                        color: '#fff',
                        borderRadius: '30px',

                        "&:hover": {
                            backgroundColor: 'rgb(181, 135, 246)',
                            color: 'black',
                        }
                    }}>Software</Button>
                    <Button component={Link} to='/tecnologias' sx={{
                        color: '#fff',
                        borderRadius: '30px',

                        "&:hover": {
                            backgroundColor: 'rgb(181, 135, 246)',
                            color: 'black',
                        }
                    }}>Comentarios</Button>
                </Box>

                <Box>
                    <Button component={Link} to='/contacto' variant='outlined'
                        sx={{
                            borderRadius: '30px',
                            border: '1px solid rgb(181, 135, 246)',
                            backgroundColor: 'transparent',
                            color: '#fff',

                            "&:hover": {
                                backgroundColor: 'rgb(181, 135, 246)',
                                color: 'black',
                            }

                        }}>
                        Hablemos
                    </Button>
                </Box>

            </Container>

        </AppBar>






    )
}

export default Navbar