import { AppBar, Box, Button, Container, IconButton, Menu, MenuItem, Typography, useMediaQuery, useTheme } from '@mui/material'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {

    // esto es para celulares y tablets
    const [anchorEl, setAnchorEl] = useState(null)
    const theme = useTheme()
    const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
    const menuAbierto = Boolean(anchorEl) && !isDesktop

    const abrirMenu = (event) => setAnchorEl(event.currentTarget)
    const cerrarMenu = () => setAnchorEl(null)

  
    useEffect(() => {
        if (isDesktop) setAnchorEl(null)
    }, [isDesktop])

    return (

        <AppBar sx={{
            padding: { xs: '0 15px', md: '15px' },
            backgroundColor: 'rgb(19, 12, 50)',
        }}>
            <Container maxWidth='lg' sx={{
                display: 'flex',
                justifyContent: { xs: 'space-between', md: 'space-evenly' },
                alignItems: 'center',
                // aqui defino lo que es la altura para los dispositivos moviles
                minHeight: { xs: '56px', sm: '64px', md: 'auto' },
                '@media (max-width: 599.95px) and (orientation: landscape)': {
                    minHeight: '48px',
                },
                px: { xs: 0, sm: 3 },
            }}>

                <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                }}>

                    <Typography sx={{
                        fontWeight: '',
                        fontFamily: 'Times New Roman',
                        fontSize: '25px',
                    }}>
                        Glx
                    </Typography>

                    <Typography sx={{
                        fontWeight: '',
                        fontFamily: 'Times New Roman',
                        fontSize: '25px',
                        color: 'rgb(181, 135, 246)',
                    }}>
                        Studio
                    </Typography>

                </Box>

                <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                    <Button component={Link} to='/Home' sx={{
                        color: '#fff',
                        borderRadius: '30px',

                        "&:hover": {
                            backgroundColor: 'rgb(181, 135, 246)',
                            color: 'black',
                        }
                    }}>Inicio</Button>
                    <Button component={Link} to='/SobreMi2' sx={{
                        color: '#fff',
                        borderRadius: '30px',

                        "&:hover": {
                            backgroundColor: 'rgb(181, 135, 246)',
                            color: 'black',
                        }
                    }}>Sobre mi</Button>
                    <Button component={Link} to='/quienes-somos' sx={{
                        color: '#fff',
                        borderRadius: '30px',

                        "&:hover": {
                            backgroundColor: 'rgb(181, 135, 246)',
                            color: 'black',
                        }
                    }}>Ilustraciones</Button>
                    <Button component={Link} to='/proyectos' sx={{
                        color: '#fff',
                        borderRadius: '30px',

                        "&:hover": {
                            backgroundColor: 'rgb(181, 135, 246)',
                            color: 'black',
                        }
                    }}>Software</Button>
                    <Button component={Link} to='/tecnologias' sx={{
                        color: '#fff',
                        borderRadius: '30px',

                        "&:hover": {
                            backgroundColor: 'rgb(181, 135, 246)',
                            color: 'black',
                        }
                    }}>Comentarios</Button>
                </Box>

                <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                    <Button component={Link} to='/contacto' variant='outlined'
                        sx={{
                            borderRadius: '30px',
                            border: '1px solid rgb(181, 135, 246)',
                            backgroundColor: 'transparent',
                            color: '#fff',

                            "&:hover": {
                                backgroundColor: 'rgb(181, 135, 246)',
                                color: 'black',
                            }

                        }}>
                        Hablemos
                    </Button>
                </Box>

                {/* este es el menu movil, OJO solo se muestra por debajo de los 900px */}
                <IconButton
                    id='navbar-menu-button'
                    aria-label='Abrir menú de navegación'
                    aria-controls={menuAbierto ? 'navbar-menu' : undefined}
                    aria-haspopup='true'
                    aria-expanded={menuAbierto}
                    onClick={abrirMenu}
                    sx={{
                        display: { xs: 'inline-flex', md: 'none' },
                        color: '#fff',
                    }}
                >

                    <Box component='svg' viewBox='0 0 24 24' aria-hidden='true'
                        sx={{ width: '24px', height: '24px' }}>
                        <path d='M3 6h18M3 12h18M3 18h18'
                            fill='none' stroke='currentColor' strokeWidth='2'
                            strokeLinecap='round' />
                    </Box>
                </IconButton>

                <Menu
                    id='navbar-menu'
                    anchorEl={anchorEl}
                    open={menuAbierto}
                    onClose={cerrarMenu}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                    MenuListProps={{ 'aria-labelledby': 'navbar-menu-button' }}
                    sx={{
                        '& .MuiPaper-root': {
                            backgroundColor: 'rgb(19, 12, 50)',
                            color: '#fff',
                            minWidth: '200px',
                            borderRadius: '12px',
                        },
                        '& .MuiMenuItem-root': {
                            minHeight: '48px',
                            '&:hover': {
                                backgroundColor: 'rgb(181, 135, 246)',
                                color: 'black',
                            },
                        },
                    }}
                >
                    <MenuItem component={Link} to='/Home' onClick={cerrarMenu}>Inicio</MenuItem>
                    <MenuItem component={Link} to='/SobreMi2' onClick={cerrarMenu}>Sobre mi</MenuItem>
                    <MenuItem component={Link} to='/quienes-somos' onClick={cerrarMenu}>Ilustraciones</MenuItem>
                    <MenuItem component={Link} to='/proyectos' onClick={cerrarMenu}>Software</MenuItem>
                    <MenuItem component={Link} to='/tecnologias' onClick={cerrarMenu}>Comentarios</MenuItem>
                    <MenuItem component={Link} to='/contacto' onClick={cerrarMenu}
                        sx={{ color: 'rgb(181, 135, 246)' }}>
                        Hablemos
                    </MenuItem>
                </Menu>

            </Container>

        </AppBar>






    )
}

export default Navbar