import { Box, Container, Typography } from '@mui/material'
import instagram from '../assets/instagram.png'
import X from '../assets/X.png'
import youtube from '../assets/youtube.png'
import pinterest from '../assets/pinterest.png'

function Footer() {

    return (

        <Box
            sx={{
                minHeight: '150px',
                backgroundColor: 'rgb(19, 12, 50)',
                py: { xs: 4, md: 6 },
            }}
        >

            <Container maxWidth='lg' sx={{
            }}>

                <Box sx={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-evenly',
                    flexDirection: { xs: 'column', md: 'row' },
                    gap: { xs: 3, md: 0 },
                }}>

                    <Box sx={{
                        width: { xs: '100%', md: '33%' },
                        textAlign: { xs: 'center', md: 'left' },
                    }}>

                        <Typography component='span' sx={{
                            fontFamily: 'Times New Roman',
                            fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                            color: 'white',
                        }}>
                            Glx
                            <Typography component='span' sx={{
                                fontFamily: 'Times New Roman',
                                fontSize: 'inherit',
                                color: 'rgb(181, 135, 246)',
                            }}>
                                Studio
                            </Typography>

                        </Typography>



                    </Box>

                    <Box sx={{
                        width: { xs: '100%', md: '33%' },
                        display: 'flex',
                        gap: { xs: '1rem', md: '1rem', lg: '1.5rem' },
                        justifyContent: { xs: 'center', md: 'flex-start' },
                        flexWrap: 'wrap',
                    }}>

                        <Box sx={{
                            backgroundColor: 'rgba(71, 56, 138, 0)',
                            width: { xs: '40px', md: '48px' },
                            aspectRatio: '1 / 1',
                            flexShrink: 0,
                            display: 'flex',
                            justifyContent: 'flex-end',
                            backgroundImage: `url(${instagram})`,
                            backgroundSize: 'contain',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}>
                        </Box>

                        <Box sx={{
                            backgroundColor: 'rgba(71, 56, 138, 0)',
                            width: { xs: '40px', md: '48px' },
                            aspectRatio: '1 / 1',
                            flexShrink: 0,
                            display: 'flex',
                            justifyContent: 'flex-end',
                            backgroundImage: `url(${X})`,
                            backgroundSize: 'contain',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}>
                        </Box>

                        <Box sx={{
                            backgroundColor: 'rgba(71, 56, 138, 0)',
                            width: { xs: '40px', md: '48px' },
                            aspectRatio: '1 / 1',
                            flexShrink: 0,
                            display: 'flex',
                            justifyContent: 'flex-end',
                            backgroundImage: `url(${youtube})`,
                            backgroundSize: 'contain',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}>
                        </Box>

                        <Box sx={{
                            backgroundColor: 'rgba(71, 56, 138, 0)',
                            width: { xs: '40px', md: '48px' },
                            aspectRatio: '1 / 1',
                            flexShrink: 0,
                            display: 'flex',
                            justifyContent: 'flex-end',
                            backgroundImage: `url(${pinterest})`,
                            backgroundSize: 'contain',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}>
                        </Box>

                    </Box>

                    <Box sx={{
                        display: 'flex',
                        width: { xs: '100%', md: '33%' },
                        justifyContent: { xs: 'center', md: 'flex-start' },
                        textAlign: { xs: 'center', md: 'left' },
                    }}>

                        <Typography sx={{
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