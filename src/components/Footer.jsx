import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function Footer() {

    return (

        <Box
            sx={{
                minHeight: '150px',
                backgroundColor: 'rgb(19, 12, 50)',
                py: 6,
            }}
        >

            <Container maxWidth='lg' sx={{
            }}>

                <Box sx={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-evenly',
                }}>

                    <Box sx={{
                        width: '33%',
                    }}>

                        <Typography variant='span' sx={{
                            fontWeight: '',
                            fontFamily: 'Times New Roman',
                            fontSize: '3rem',
                            color: 'white',
                        }}>
                            Glx
                            <Typography variant='span' sx={{
                                fontWeight: '',
                                fontFamily: 'Times New Roman',
                                fontSize: '3rem',
                                color: 'rgb(181, 135, 246)',
                            }}>
                                Studio
                            </Typography>

                        </Typography>



                    </Box>

                    <Box sx={{
                        width: '33%',
                        display: 'flex',
                        gap: '1.5rem',
                    }}>

                        <Box sx={{
                            backgroundColor: 'rgba(71, 56, 138, 0)',
                            padding: '20px',
                            width: '2rem',
                            height: '5vh',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            backgroundImage: `url(src/assets/instagram.png)`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}>
                        </Box>

                        <Box sx={{
                            backgroundColor: 'rgba(71, 56, 138, 0)',
                            padding: '20px',
                            width: '2rem',
                            height: '5vh',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            backgroundImage: `url(src/assets/X.png)`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}>
                        </Box>

                        <Box sx={{
                            backgroundColor: 'rgba(71, 56, 138, 0)',
                            padding: '20px',
                            width: '2rem',
                            height: '5vh',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            backgroundImage: `url(src/assets/youtube.png)`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}>
                        </Box>

                        <Box sx={{
                            backgroundColor: 'rgba(71, 56, 138, 0)',
                            padding: '20px',
                            width: '2rem',
                            height: '5vh',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            backgroundImage: `url(src/assets/pinterest.png)`,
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

                        <Typography sx={{
                            fontWeight: '',
                            fontFamily: 'Times New Roman',
                            color: 'white',
                        }}>
                            © 2026 GlxStudio. Todos los derechos reservados.
                        </Typography>

                    </Box>

                </Box>

            </Container>

        </Box>

    )
}

export default Footer