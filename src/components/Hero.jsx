import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function Hero() {

    return (
        <Box sx={{
            width: '100%',
            minHeight: '100vh',
            backgroundColor: '#7c4dff',
            display: 'flex',
            alignItems: 'center',
            backgroundImage: `url(src/assets/gato.png)`,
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
                }}>
                    <Typography sx={{
                        color: '#fff',
                        fontSize: '200px',
                        fontWeight: 'bold',
                        "&:hover": {
                            textShadow: '0 0 20px rgba(181, 135, 246, 0.41)',
                            
                        }
                    }}>
                        Glx
                        <Typography variant='span' sx={{
                            color: 'rgb(181, 135, 246)',
                            fontSize: '200px',
                            fontWeight: 'bold',
                        }}>
                            Studio
                        </Typography>
                    </Typography>

                    <Typography sx={{
                        color: '#ffffff8c',
                        fontSize: '60px',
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