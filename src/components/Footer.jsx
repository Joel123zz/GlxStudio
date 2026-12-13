import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function Footer() {

    return (

        <Box
            sx={{
                minHeight: '150px',
                backgroundColor: 'rgb(255, 255, 255)',
                py: 6,
            }}
        >

            <Container maxWidth='lg' sx={{
            }}>

                <Box sx={{
                    width: '100%',
                    display: 'flex',
                }}>

                    <Box sx={{
                        width: '33%',
                    }}>

                        <Typography>
                            GlxStudio
                        </Typography>

                    </Box>

                    <Box sx={{
                        width: '33%',
                        display: 'flex',
                        gap: '0.3rem',
                    }}>

                        <Box sx={{
                            backgroundColor: 'rgb(71, 56, 138)',
                            padding: '20px',
                            width: '20%',
                            height: '6vh',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            backgroundImage: `url(src/assets/gato.png)`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}>
                        </Box>

                        <Box sx={{
                            backgroundColor: 'rgb(71, 56, 138)',
                            padding: '20px',
                            width: '20%',
                            height: '6vh',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            backgroundImage: `url(src/assets/gato.png)`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}>
                        </Box>

                        <Box sx={{
                            backgroundColor: 'rgb(71, 56, 138)',
                            padding: '20px',
                            width: '20%',
                            height: '6vh',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            backgroundImage: `url(src/assets/gato.png)`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}>
                        </Box>

                        <Box sx={{
                            backgroundColor: 'rgb(71, 56, 138)',
                            padding: '20px',
                            width: '20%',
                            height: '6vh',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            backgroundImage: `url(src/assets/gato.png)`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}>
                        </Box>

                    </Box>

                    <Box sx={{
                        display: 'flex',
                        width: '33%',
                    }}>

                        <Typography>
                            © 2026 GlxStudio. Todos los derechos reservados.
                        </Typography>

                    </Box>

                </Box>

            </Container>

        </Box>

    )
}

export default Footer