import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function Software() {

    return (
        <Box
            sx={{
                minHeight: '290px',
                backgroundColor: 'rgb(230, 230, 248)',
                py: 6,
                boxShadow: '0px 20px 20px rgb(230, 230, 248)',
            }}
        >
            <Container maxWidth='lg' sx={{
            }}>

                <Box sx={{
                    backgroundColor: 'rgba(207, 173, 255, 0.27)',
                    width: '95%',
                    padding: '20px',
                    borderRadius: '10px',
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-evenly',
                    alignItems: 'center',

                }}>

                    <Box>

                        <Typography sx={{
                            color: '#352b66',
                            letterSpacing: '3px',
                            fontSize: '15px',
                            fontWeight: 'bold',
                        }}>
                            Software
                        </Typography>

                        <Box sx={{
                            width: '200px',
                        }}>

                            <Typography sx={{
                                color: '#352b66',
                                fontSize: '30px',
                                fontWeight: 'bold',
                            }}>
                                Herramientas que utilizo
                            </Typography>

                        </Box>

                        <Box sx={{
                            width: '300px',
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
                        gap: '50px'

                    }}>

                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',


                        }}>

                            <Box sx={{
                                width: '65px',
                                height: '65px',
                                backgroundColor: '#7c4dff',
                                display: 'flex',
                                borderRadius: '20px',
                                backgroundImage: `url(src/assets/clip.png)`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat',
                                boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                margin: '30px 0px'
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


                        }}>

                            <Box sx={{
                                width: '65px',
                                height: '65px',
                                backgroundColor: '#7c4dff',
                                display: 'flex',
                                borderRadius: '20px',
                                backgroundImage: `url(src/assets/effects.png)`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat',
                                boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                margin: '30px 0px'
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


                        }}>

                            <Box sx={{
                                width: '65px',
                                height: '65px',
                                backgroundColor: '#7c4dff',
                                display: 'flex',
                                borderRadius: '20px',
                                backgroundImage: `url(src/assets/React.png)`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat',
                                boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                margin: '30px 0px'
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


                        }}>

                            <Box sx={{
                                width: '65px',
                                height: '65px',
                                backgroundColor: '#7c4dff',
                                display: 'flex',
                                borderRadius: '10px',
                                backgroundImage: `url(public/tarjeta1.png)`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'bottom',
                                backgroundRepeat: 'no-repeat',
                                boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                                margin: '30px 0px'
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

                    <Box>

                        <Box sx={{
                            backgroundColor: 'rgb(181, 135, 246)',
                            width: '3px',
                            height: '150px',
                        }}>

                        </Box>

                    </Box>

                    <Box>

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