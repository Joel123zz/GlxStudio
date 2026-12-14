import { Box, Container, Typography } from '@mui/material'
import empresaria from '../assets/empresaria.png'

function Comentarios() {

    return (

        <Box
            sx={{
                minHeight: '290px',
                backgroundColor: 'rgb(255, 255, 255)',
                py: { xs: 5, sm: 7, md: 10 },
                boxShadow: '0px 20px 20px rgb(230, 230, 248)',
            }}
        >

            <Container maxWidth='lg' sx={{

            }}>


                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    mb: { xs: 3, md: 4 },
                }}>
                    <Typography sx={{
                        color: '#352b66',
                        letterSpacing: '3px',
                        fontSize: { xs: '0.8125rem', sm: '0.9375rem' },
                        fontWeight: 'bold',
                    }}>
                        COMENTARIOS
                    </Typography>

                    <Typography sx={{
                        color: '#352b66',
                        fontSize: 'clamp(1.75rem, 4.5vw, 3.125rem)',
                        fontWeight: 'bold',
                    }}>
                        Lo que dicen mis clientes
                    </Typography>
                </Box>

                <Box sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    alignItems: 'stretch',
                    gap: '20px',
                }}>
                  
                    <Box sx={{
                        boxShadow: '0px 0px 20px 0px rgb(181, 135, 246)',
                        py: { xs: 3, md: 4 },
                        px: 2,
                        borderRadius: '30px',
                        width: { xs: '100%', sm: 'calc((100% - 20px) / 2)', lg: 'calc((100% - 40px) / 3)' },
                        minHeight: '200px',
                        minWidth: 0,
                        boxSizing: 'border-box',
                        display: 'flex',
                        alignItems: 'center',
                    }}>

                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'space-evenly',
                            alignItems: 'center',
                            width: '100%',
                            gap: { xs: 1.5, lg: 1 },
                        }}>

                            <Box sx={{
                                width: { xs: 'auto', lg: '30%' },
                                flexShrink: 0,
                            }}>

                                <Box sx={{
                                    width: { xs: '52px', sm: '60px', lg: '65px' },
                                    aspectRatio: '1 / 1',
                                    backgroundColor: '#7c4dff',
                                    display: 'flex',
                                    borderRadius: '100px',
                                    backgroundImage: `url(${empresaria})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    backgroundRepeat: 'no-repeat',
                                    boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                    margin: { xs: '0px', lg: '30px 0px' }
                                }}>

                                </Box>

                            </Box>

                            <Box sx={{
                                flex: 1,
                                minWidth: 0,
                                overflowWrap: 'anywhere',

                            }}>

                                <Typography sx={{
                                    color: '#352b66',
                                    fontSize: '0.875rem',

                                }}>
                                    "El trabajo fue increible, supero mis expectativas. ¡Totalmente recomendado!"
                                </Typography>

                                <Typography sx={{
                                    color: '#352b66',
                                    fontSize: '0.875rem',
                                    fontWeight: 'bold',
                                }}>
                                    - Ana R.
                                </Typography>

                                <Box sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    py: 1,
                                }}>
                                    <Typography sx={{
                                        color: '#352b66',
                                        fontSize: '0.875rem',

                                    }}>
                                        Cliente particular
                                    </Typography>

                                    <Box sx={{
                                        width: '100%',
                                        maxWidth: '200px',
                                        height: '30px',
                                        backgroundColor: '#7c4dff',
                                        display: 'flex',
                                        borderRadius: '0px',
                                        backgroundImage: `url(${import.meta.env.BASE_URL}empresaria.png)`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'bottom',
                                        backgroundRepeat: 'no-repeat',
                                        boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                        margin: '5px 0px'
                                    }}>

                                    </Box>

                                </Box>

                            </Box>

                        </Box>


                    </Box>

                    <Box sx={{
                        boxShadow: '0px 0px 20px 0px rgb(181, 135, 246)',
                        py: { xs: 3, md: 4 },
                        px: 2,
                        borderRadius: '30px',
                        width: { xs: '100%', sm: 'calc((100% - 20px) / 2)', lg: 'calc((100% - 40px) / 3)' },
                        minHeight: '200px',
                        minWidth: 0,
                        boxSizing: 'border-box',
                        display: 'flex',
                        alignItems: 'center',
                    }}>

                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'space-evenly',
                            alignItems: 'center',
                            width: '100%',
                            gap: { xs: 1.5, lg: 1 },
                        }}>

                            <Box sx={{
                                width: { xs: 'auto', lg: '30%' },
                                flexShrink: 0,
                            }}>

                                <Box sx={{
                                    width: { xs: '52px', sm: '60px', lg: '65px' },
                                    aspectRatio: '1 / 1',
                                    backgroundColor: '#7c4dff',
                                    display: 'flex',
                                    borderRadius: '100px',
                                    backgroundImage: `url(${empresaria})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'bottom',
                                    backgroundRepeat: 'no-repeat',
                                    boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                    margin: { xs: '0px', lg: '30px 0px' }
                                }}>

                                </Box>

                            </Box>

                            <Box sx={{
                                flex: 1,
                                minWidth: 0,
                                overflowWrap: 'anywhere',

                            }}>

                                <Typography sx={{
                                    color: '#352b66',
                                    fontSize: '0.875rem',

                                }}>
                                    "El trabajo fue increible, supero mis expectativas. ¡Totalmente recomendado!"
                                </Typography>

                                <Typography sx={{
                                    color: '#352b66',
                                    fontSize: '0.875rem',
                                    fontWeight: 'bold',
                                }}>
                                    - Ana R.
                                </Typography>

                                <Box sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    py: 1,
                                }}>
                                    <Typography sx={{
                                        color: '#352b66',
                                        fontSize: '0.875rem',

                                    }}>
                                        Cliente particular
                                    </Typography>

                                    <Box sx={{
                                        width: '100%',
                                        maxWidth: '200px',
                                        height: '30px',
                                        backgroundColor: '#7c4dff',
                                        display: 'flex',
                                        borderRadius: '0px',
                                        backgroundImage: `url(${import.meta.env.BASE_URL}tarjeta1.png)`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'bottom',
                                        backgroundRepeat: 'no-repeat',
                                        boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                        margin: '5px 0px'
                                    }}>

                                    </Box>

                                </Box>

                            </Box>

                        </Box>


                    </Box>

                    <Box sx={{
                        boxShadow: '0px 0px 20px 0px rgb(181, 135, 246)',
                        py: { xs: 3, md: 4 },
                        px: 2,
                        borderRadius: '30px',
                        width: { xs: '100%', sm: 'calc((100% - 20px) / 2)', lg: 'calc((100% - 40px) / 3)' },
                        minHeight: '200px',
                        minWidth: 0,
                        boxSizing: 'border-box',
                        display: 'flex',
                        alignItems: 'center',
                    }}>

                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'space-evenly',
                            alignItems: 'center',
                            width: '100%',
                            gap: { xs: 1.5, lg: 1 },
                        }}>

                            <Box sx={{
                                width: { xs: 'auto', lg: '30%' },
                                flexShrink: 0,
                            }}>

                                <Box sx={{
                                    width: { xs: '52px', sm: '60px', lg: '65px' },
                                    aspectRatio: '1 / 1',
                                    backgroundColor: '#7c4dff',
                                    display: 'flex',
                                    borderRadius: '100px',
                                    backgroundImage: `url(${empresaria})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'bottom',
                                    backgroundRepeat: 'no-repeat',
                                    boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                    margin: { xs: '0px', lg: '30px 0px' }
                                }}>

                                </Box>

                            </Box>

                            <Box sx={{
                                flex: 1,
                                minWidth: 0,
                                overflowWrap: 'anywhere',

                            }}>

                                <Typography sx={{
                                    color: '#352b66',
                                    fontSize: '0.875rem',

                                }}>
                                    "El trabajo fue increible, supero mis expectativas. ¡Totalmente recomendado!"
                                </Typography>

                                <Typography sx={{
                                    color: '#352b66',
                                    fontSize: '0.875rem',
                                    fontWeight: 'bold',
                                }}>
                                    - Ana R.
                                </Typography>

                                <Box sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    py: 1,
                                }}>
                                    <Typography sx={{
                                        color: '#352b66',
                                        fontSize: '0.875rem',

                                    }}>
                                        Cliente particular
                                    </Typography>

                                    <Box sx={{
                                        width: '100%',
                                        maxWidth: '200px',
                                        height: '30px',
                                        backgroundColor: '#7c4dff',
                                        display: 'flex',
                                        borderRadius: '0px',
                                        backgroundImage: `url(${import.meta.env.BASE_URL}tarjeta1.png)`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'bottom',
                                        backgroundRepeat: 'no-repeat',
                                        boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                        margin: '5px 0px'
                                    }}>

                                    </Box>

                                </Box>

                            </Box>

                        </Box>


                    </Box>



                </Box>


            </Container>

        </Box>

    )
}

export default Comentarios