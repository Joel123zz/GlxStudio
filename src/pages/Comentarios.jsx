import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function Comentarios() {

    return (

        <Box
            sx={{
                minHeight: '290px',
                backgroundColor: 'rgb(255, 255, 255)',
                py: 10,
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
                    
                }}>
                    <Typography sx={{
                        color: '#352b66',
                        letterSpacing: '3px',
                        fontSize: '15px',
                        fontWeight: 'bold',
                    }}>
                        COMENTARIOS
                    </Typography>

                    <Typography sx={{
                        color: '#352b66',
                        fontSize: '50px',
                        fontWeight: 'bold',
                    }}>
                        Lo que dicen mis clientes
                    </Typography>
                </Box>

                <Box sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-evenly',
                    alignItems: 'center',
                    gap: '20px',
                }}>
                  
                    <Box sx={{
                        boxShadow: '0px 0px 20px 0px rgb(181, 135, 246)',
                        py: 4,
                        px: 2,
                        borderRadius: '30px',
                        width: '32%',
                        height: '200px',
                    }}>

                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'space-evenly',
                            alignItems: 'center',
                        }}>

                            <Box sx={{
                                width: '30%',
                            }}>

                                <Box sx={{
                                    width: '65px',
                                    height: '65px',
                                    backgroundColor: '#7c4dff',
                                    display: 'flex',
                                    borderRadius: '100px',
                                    backgroundImage: `url(src/assets/empresaria.png)`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    backgroundRepeat: 'no-repeat',
                                    boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                    margin: '30px 0px'
                                }}>

                                </Box>

                            </Box>

                            <Box sx={{
                                width: '70%',

                            }}>

                                <Typography sx={{
                                    color: '#352b66',
                                    fontSize: '13px',

                                }}>
                                    "El trabajo fue increible, supero mis expectativas. ¡Totalmente recomendado!"
                                </Typography>

                                <Typography sx={{
                                    color: '#352b66',
                                    fontSize: '13px',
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
                                        fontSize: '13px',

                                    }}>
                                        Cliente particular
                                    </Typography>

                                    <Box sx={{
                                        width: '200px',
                                        height: '30px',
                                        backgroundColor: '#7c4dff',
                                        display: 'flex',
                                        borderRadius: '0px',
                                        backgroundImage: `url(public/empresaria.png)`,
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
                        py: 4,
                        px: 2,
                        borderRadius: '30px',
                        width: '32%',
                        height: '200px',
                    }}>

                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'space-evenly',
                            alignItems: 'center',
                        }}>

                            <Box sx={{
                                width: '30%',
                            }}>

                                <Box sx={{
                                    width: '65px',
                                    height: '65px',
                                    backgroundColor: '#7c4dff',
                                    display: 'flex',
                                    borderRadius: '100px',
                                    backgroundImage: `url(src/assets/empresaria.png)`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'bottom',
                                    backgroundRepeat: 'no-repeat',
                                    boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                    margin: '30px 0px'
                                }}>

                                </Box>

                            </Box>

                            <Box sx={{
                                width: '70%',

                            }}>

                                <Typography sx={{
                                    color: '#352b66',
                                    fontSize: '13px',

                                }}>
                                    "El trabajo fue increible, supero mis expectativas. ¡Totalmente recomendado!"
                                </Typography>

                                <Typography sx={{
                                    color: '#352b66',
                                    fontSize: '13px',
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
                                        fontSize: '13px',

                                    }}>
                                        Cliente particular
                                    </Typography>

                                    <Box sx={{
                                        width: '200px',
                                        height: '30px',
                                        backgroundColor: '#7c4dff',
                                        display: 'flex',
                                        borderRadius: '0px',
                                        backgroundImage: `url(public/tarjeta1.png)`,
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
                        py: 4,
                        px: 2,
                        borderRadius: '30px',
                        width: '32%',
                        height: '200px',
                    }}>

                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'space-evenly',
                            alignItems: 'center',
                        }}>

                            <Box sx={{
                                width: '30%',
                            }}>

                                <Box sx={{
                                    width: '65px',
                                    height: '65px',
                                    backgroundColor: '#7c4dff',
                                    display: 'flex',
                                    borderRadius: '100px',
                                    backgroundImage: `url(src/assets/empresaria.png)`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'bottom',
                                    backgroundRepeat: 'no-repeat',
                                    boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                    margin: '30px 0px'
                                }}>

                                </Box>

                            </Box>

                            <Box sx={{
                                width: '70%',

                            }}>

                                <Typography sx={{
                                    color: '#352b66',
                                    fontSize: '13px',

                                }}>
                                    "El trabajo fue increible, supero mis expectativas. ¡Totalmente recomendado!"
                                </Typography>

                                <Typography sx={{
                                    color: '#352b66',
                                    fontSize: '13px',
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
                                        fontSize: '13px',

                                    }}>
                                        Cliente particular
                                    </Typography>

                                    <Box sx={{
                                        width: '200px',
                                        height: '30px',
                                        backgroundColor: '#7c4dff',
                                        display: 'flex',
                                        borderRadius: '0px',
                                        backgroundImage: `url(public/tarjeta1.png)`,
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