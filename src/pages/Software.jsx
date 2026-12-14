import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import clip from '../assets/clip.png'
import effects from '../assets/effects.png'
import reactIcon from '../assets/React.png'

function Software() {

    return (
        <Box
            sx={{
                minHeight: { xs: 'auto', md: '290px' },
                backgroundColor: 'rgb(230, 230, 248)',
                py: { xs: 4, md: 6 },
                boxShadow: '0px 20px 20px rgb(230, 230, 248)',
            }}
        >
            <Container maxWidth='lg' sx={{
            }}>

                <Box sx={{
                    backgroundColor: 'rgba(207, 173, 255, 0.27)',
                    width: { xs: '100%', lg: '95%' },
                    boxSizing: 'border-box',
                    padding: { xs: '16px', sm: '20px' },
                    borderRadius: '10px',
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    justifyContent: 'space-evenly',
                    alignItems: 'center',
                    gap: { xs: 3, md: 2 },

                }}>

                    <Box sx={{
                        minWidth: 0,
                        textAlign: { xs: 'center', md: 'left' },
                    }}>

                        <Typography sx={{
                            color: '#352b66',
                            letterSpacing: '3px',
                            fontSize: '15px',
                            fontWeight: 'bold',
                        }}>
                            Software
                        </Typography>

                        <Box sx={{
                            width: { xs: '100%', md: '200px' },
                        }}>

                            <Typography sx={{
                                color: '#352b66',
                                fontSize: { xs: '1.5rem', sm: '1.75rem', lg: '30px' },
                                fontWeight: 'bold',
                            }}>
                                Herramientas que utilizo
                            </Typography>

                        </Box>

                        <Box sx={{
                            width: { xs: '100%', md: '220px', lg: '300px' },
                        }}>

                            <Typography sx={{
                                color: '#352b66',
                                fontSize: '15px',
                            }}>
                                Trabajo con distintas herramientas para darle vida a mis proyectos
                            </Typography>

                        </Box>

                    </Box>

                    <Box sx={{
                        display: 'flex',
                        flexWrap: { xs: 'wrap', sm: 'nowrap' },
                        justifyContent: 'center',
                        width: { xs: '100%', sm: 'auto' },
                        maxWidth: { xs: '320px', sm: 'none' },
                        gap: { xs: 2, sm: 4, md: 2, lg: '50px' }

                    }}>

                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            flexBasis: { xs: 'calc((100% - 16px) / 2)', sm: 'auto' },
                            flexShrink: 0,
                            textAlign: 'center',


                        }}>

                            <Box sx={{
                                width: { xs: '56px', sm: '65px' },
                                height: { xs: '56px', sm: '65px' },
                                backgroundColor: '#7c4dff',
                                display: 'flex',
                                borderRadius: '20px',
                                backgroundImage: `url(${clip})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat',
                                boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                margin: { xs: '8px 0px', md: '30px 0px' }
                            }}>
                            </Box>


                            <Typography sx={{
                                color: '#352b66',
                                fontSize: '12px',
                                fontWeight: 'bold',
                            }}>
                                Clip Studio
                            </Typography>

                            <Typography sx={{
                                color: '#352b66',
                                fontSize: '12px',
                                fontWeight: 'bold',
                            }}>
                                Paint
                            </Typography>

                        </Box>

                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            flexBasis: { xs: 'calc((100% - 16px) / 2)', sm: 'auto' },
                            flexShrink: 0,
                            textAlign: 'center',


                        }}>

                            <Box sx={{
                                width: { xs: '56px', sm: '65px' },
                                height: { xs: '56px', sm: '65px' },
                                backgroundColor: '#7c4dff',
                                display: 'flex',
                                borderRadius: '20px',
                                backgroundImage: `url(${effects})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat',
                                boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                margin: { xs: '8px 0px', md: '30px 0px' }
                            }}>
                            </Box>

                            <Typography sx={{
                                color: '#352b66',
                                fontSize: '12px',
                                fontWeight: 'bold',
                            }}>
                                Adobe
                            </Typography>

                            <Typography sx={{
                                color: '#352b66',
                                fontSize: '12px',
                                fontWeight: 'bold',
                            }}>
                                Affter Effects
                            </Typography>

                        </Box>

                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            flexBasis: { xs: 'calc((100% - 16px) / 2)', sm: 'auto' },
                            flexShrink: 0,
                            textAlign: 'center',


                        }}>

                            <Box sx={{
                                width: { xs: '56px', sm: '65px' },
                                height: { xs: '56px', sm: '65px' },
                                backgroundColor: '#7c4dff',
                                display: 'flex',
                                borderRadius: '20px',
                                backgroundImage: `url(${reactIcon})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat',
                                boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                margin: { xs: '8px 0px', md: '30px 0px' }
                            }}>
                            </Box>

                            <Typography sx={{
                                color: '#352b66',
                                fontSize: '12px',
                                fontWeight: 'bold',
                            }}>
                                React
                            </Typography>

                        </Box>

                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            flexBasis: { xs: 'calc((100% - 16px) / 2)', sm: 'auto' },
                            flexShrink: 0,
                            textAlign: 'center',


                        }}>

                            <Box sx={{
                                width: { xs: '56px', sm: '65px' },
                                height: { xs: '56px', sm: '65px' },
                                backgroundColor: '#7c4dff',
                                display: 'flex',
                                borderRadius: '10px',
                                backgroundImage: `url(${import.meta.env.BASE_URL}tarjeta1.png)`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'bottom',
                                backgroundRepeat: 'no-repeat',
                                boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                margin: { xs: '8px 0px', md: '30px 0px' }
                            }}>
                            </Box>

                            <Typography sx={{
                                color: '#352b66',
                                fontSize: '12px',
                                fontWeight: 'bold',
                            }}>
                                no se xd
                            </Typography>

                        </Box>


                    </Box>

                    <Box sx={{
                        width: { xs: '100%', md: 'auto' },
                        maxWidth: { xs: '320px', md: 'none' },
                        flexShrink: 0,
                    }}>

                        <Box sx={{
                            backgroundColor: 'rgb(181, 135, 246)',
                            width: { xs: '100%', md: '3px' },
                            height: { xs: '3px', md: '150px' },
                        }}>

                        </Box>

                    </Box>

                    <Box sx={{
                        flexShrink: 0,
                    }}>

                        <Button component={Link} to='/Software2' variant='outlined'
                            sx={{
                                borderRadius: '30px',
                                border: '1px solid rgb(181, 135, 246)',
                                backgroundColor: 'rgb(181, 135, 246)',
                                color: '#352b66',
                                fontWeight: 'bold',

                                "&:hover": {
                                    backgroundColor: 'rgb(181, 135, 246)',
                                    color: '#fff',
                                }

                            }}>
                            + y más...
                        </Button>

                    </Box>




                </Box>

            </Container>

        </Box>
    )
}

export default Software
