import { Box, Container, Toolbar, Typography } from '@mui/material'
import icon1alt from '../assets/icon1alt.png'
import lapiz from '../assets/lapiz.png'
import pc from '../assets/pc.png'
import creatividad from '../assets/creatividad.png'
import html from '../assets/html.png'
import profesional from '../assets/profesional.png'


function ElementoLista({ imagen, texto }) {
    return (
        <Box sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            minWidth: 0,
            py: { xs: 1, md: '15px' }
        }}>
            <Box sx={{
                width: '40px',
                height: '40px',
                flexShrink: 0, 
                backgroundColor: '#2c19618a',
                borderRadius: '10%',
                backgroundImage: `url(${imagen})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)'
            }} />

            <Typography sx={{
                fontSize: '0.9375rem',
                color: '#291858e1',
                minWidth: 0,
                overflowWrap: 'anywhere'
            }}>
                {texto}
            </Typography>
        </Box>
    )
}


function Separador({ altura, gridColumn }) {
    return (
        <Box aria-hidden='true' sx={{
            gridColumn,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: 0
        }}>
            <Box sx={{
                width: { xs: '100%', md: '3px' },
                maxWidth: { xs: '400px', md: 'none' },
                height: { xs: '2px', md: altura },
                backgroundColor: '#7c4dff83'
            }} />
        </Box>
    )
}

function SobreMi2() {
    return (
        <Box sx={{
            width: '100%',
            minHeight: { xs: '100dvh', lg: 'max(720px, 100dvh)' },
            boxSizing: 'border-box',
            backgroundColor: 'rgb(230, 230, 248)'
        }}>

            <Toolbar />

            <Container maxWidth='lg' sx={{
                width: '100%',
                boxSizing: 'border-box',
                px: { xs: 2, sm: 3 },
                pt: { xs: 4, sm: 3, md: 0 }
            }}>

                {/* Primera sección: perfil y habilidades. */}
                <Box sx={{
                    display: 'grid',

                    gridTemplateColumns: {
                        xs: 'minmax(0, 1fr)',
                        sm: 'minmax(0, 1fr) minmax(0, 1fr)',
                        md: '220px minmax(0, 1.15fr) 40px minmax(0, 1fr)',
                        lg: '300px minmax(0, 1.15fr) minmax(0, 1fr) minmax(0, 1fr)'
                    },
                    alignItems: 'center',
                    gap: { xs: 3, md: 3, lg: '40px' }
                }}>
                    <Box sx={{
                        width: { xs: 'min(65vw, 220px)', sm: 'min(100%, 260px)', md: '220px', lg: '300px' },
                        maxWidth: '100%',
                        aspectRatio: '1 / 1', 
                        backgroundColor: '#7c4dff',
                        borderRadius: '50%',
                        backgroundImage: `url(${icon1alt})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                        boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
                        justifySelf: 'center',
                        my: { xs: 0, md: '30px' }
                    }} />

                    <Box sx={{
                        minWidth: 0,
                        textAlign: { xs: 'center', sm: 'left' },
                        maxWidth: { xs: '480px', sm: 'none' },
                        justifySelf: 'center',
                        width: '100%'
                    }}>
                        <Typography sx={{
                            letterSpacing: '5px',
                            fontSize: '0.8125rem',
                            fontWeight: 'bold',
                            color: '#291858e1'
                        }}>
                            HOLA, SOY
                        </Typography>

                        <Typography component='h1' sx={{
                            fontWeight: 'bold',
                            fontSize: 'clamp(1.625rem, 3vw, 1.875rem)',
                            letterSpacing: '2px',
                            pb: { xs: 1.5, md: '20px' },
                            fontFamily: 'Times New Roman',
                            color: '#2f1c63'
                        }}>
                            NOCTIS
                        </Typography>

                        <Typography sx={{
                            fontSize: { xs: '1rem', sm: '0.9375rem', lg: '0.8125rem' },
                            color: '#291858e1',
                            overflowWrap: 'anywhere'
                        }}>
                            Artista, ilustrador digital y Programador Web, enfocado en crear ilustraciones y paginas web con estilo propio, combinando creatividad, narrativa y estetica.
                        </Typography>
                    </Box>

                    <Separador altura='200px' gridColumn={{ xs: '1 / -1', md: 'auto' }} />

                    <Box sx={{
                        gridColumn: { xs: '1 / -1', md: 'auto' },
                        display: 'grid',
                        gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(3, minmax(0, 1fr))', md: 'minmax(0, 1fr)' },
                        gap: { xs: 0, sm: 2, md: 0 },
                        width: '100%',
                        maxWidth: { xs: '320px', sm: 'none' },
                        justifySelf: 'center',
                        minWidth: 0
                    }}>
                        <ElementoLista imagen={lapiz} texto='Ilustrador digital' />
                        <ElementoLista imagen={pc} texto='Programador Web' />
                        <ElementoLista imagen={creatividad} texto='Enfermo de la creatividad' />
                    </Box>
                </Box>

                {/* Segunda sección: mi enfoque y servicios. */}
                <Box sx={{
                    width: '100%',
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'minmax(0, 1fr)',
                        sm: 'minmax(0, 1fr) 3px minmax(0, 1fr)',
                        md: 'minmax(0, 1fr) minmax(0, 0.6fr) minmax(0, 1fr)',
                        lg: 'repeat(3, minmax(0, 1fr))'
                    },
                    alignItems: 'start',
                    gap: { xs: 3, sm: 3, lg: 0 },
                    py: { xs: 6, sm: 8, md: 10, lg: '100px' }
                }}>
                    <Box sx={{
                        minWidth: 0,
                        width: '100%',
                        maxWidth: { xs: '480px', sm: 'none' },
                        justifySelf: 'center',
                        textAlign: { xs: 'center', sm: 'left' }
                    }}>
                        <Typography sx={{
                            letterSpacing: '3px',
                            fontSize: '0.8125rem',
                            fontWeight: 'bold',
                            color: '#291858e1'
                        }}>
                            MI ENFOQUE
                        </Typography>

                        <Typography component='h2' sx={{
                            fontWeight: 'bold',
                            fontSize: 'clamp(2rem, 4.2vw, 3.125rem)',
                            letterSpacing: '2px',
                            py: { xs: 1.5, md: '20px' },
                            fontFamily: 'Times New Roman',
                            color: '#2f1c63',
                            overflowWrap: 'anywhere'
                        }}>
                            Que ofrezco?
                        </Typography>

                        <Typography sx={{
                            fontSize: { xs: '1rem', md: '1.125rem', lg: '1.25rem' },
                            color: '#291858e1',
                            overflowWrap: 'anywhere'
                        }}>
                            Ilustraciones y Paginas web de alta calidad y con identidad visual cuidada, ideales para proyectos personales, marcas o incluso proyectos comerciales.
                        </Typography>
                    </Box>

                    <Box aria-hidden='true' sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignSelf: 'stretch',
                        minWidth: 0
                    }}>
                        <Box sx={{
                            width: { xs: '100%', sm: '3px' },
                            maxWidth: { xs: '400px', sm: 'none' },
                            height: { xs: '2px', sm: '250px' },
                            backgroundColor: '#7c4dff83'
                        }} />
                    </Box>

                    <Box sx={{
                        width: '100%',
                        maxWidth: { xs: '320px', sm: 'none' },
                        justifySelf: 'center',
                        minWidth: 0
                    }}>
                        <ElementoLista imagen={pc} texto='Ilustraciones y Paginas Web personalizadas' />
                        <ElementoLista imagen={html} texto='Estilos flexibles' />
                        <ElementoLista imagen={profesional} texto='Trabajo profesional' />
                    </Box>
                </Box>
            </Container>
        </Box>
    )
}

export default SobreMi2
