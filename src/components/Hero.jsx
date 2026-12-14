import { Box, Container, Typography } from '@mui/material'
import gato from '../assets/gato.png'

function Hero() {

    return (
        <Box sx={{
            width: '100%',
            minHeight: '100svh',
            boxSizing: 'border-box',
            py: { xs: 4, md: 0 },
            backgroundColor: '#7c4dff',
            display: 'flex',
            alignItems: 'center',
            backgroundImage: `url(${gato})`,
            backgroundSize: 'cover',
            backgroundPosition: 'bottom',
            backgroundRepeat: 'no-repeat',
            boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
        }}>

            <Container maxWidth='lg' sx={{
                display: 'flex',
                justifyContent: 'center',

            }}>
                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    minWidth: 0,
                    textAlign: 'center',
                }}>
                    <Typography component='h1' sx={{
                        color: '#fff',
                        fontSize: 'clamp(2rem, 15vw, 12.5rem)',
                        overflowWrap: 'anywhere',
                        fontWeight: 'bold',
                        "&:hover": {
                            textShadow: '0 0 20px rgba(181, 135, 246, 0.41)',

                        }
                    }}>
                        Glx
                        <Typography component='span' sx={{
                            color: 'rgb(181, 135, 246)',
                            fontSize: 'inherit',
                            fontWeight: 'bold',
                        }}>
                            Studio
                        </Typography>
                    </Typography>

                    <Typography sx={{
                        color: '#ffffff8c',
                        fontSize: 'clamp(1.25rem, 4.2vw, 3.75rem)',
                        overflowWrap: 'anywhere',
                        fontWeight: 'bold',
                        fontFamily: 'times new roman',

                        "&:hover": {
                            textShadow: '0 0 20px rgba(181, 135, 246, 0.41)',
                            color: '#ffffffd0',

                        }

                    }}>
                        Modelando tus sueños
                    </Typography>

                </Box>

            </Container>

        </Box>
    )
}

export default Hero
