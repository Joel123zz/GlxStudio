import { Box, Container, Typography, Button, } from "@mui/material"
import { Link } from 'react-router-dom'
import icon1alt from '../assets/icon1alt.png'

function SobreMi() {
  return (
    <Box
      sx={{
        minHeight: { xs: 'auto', md: '520px' },
        backgroundColor: 'rgb(230, 230, 248)',
        py: { xs: 4, sm: 5, md: 6 },
        boxShadow: '0px 20px 20px rgb(230, 230, 248)',
      }}
    >

      <Container maxWidth='lg' sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: { xs: 3, sm: 4, md: '50px' },
      }}>


        <Box sx={{
          width: { xs: '100%', md: '50%' },
          maxWidth: { xs: '550px', md: 'none' },
          minWidth: 0,
          height: { xs: 'auto', md: '400px', lg: '500px' },
          aspectRatio: { xs: '1 / 1', md: 'auto' },
          backgroundColor: '#7c4dff',
          display: 'flex',
          borderRadius: '10px',
          backgroundImage: `url(${icon1alt})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
          margin: { xs: '0px', md: '30px 0px' }
        }}>

        </Box>

        <Box sx={{
          width: { xs: '100%', md: '50%' },
          minWidth: 0,
          textAlign: { xs: 'center', md: 'left' },
        }}>
          <Box sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: { xs: 'center', md: 'flex-start' },
            gap: '10px',
          }}>
            <Typography sx={{
              color: '#352b66',
              fontSize: { xs: '0.875rem', md: '0.9375rem' },
              fontWeight: 'bold',
              py: 1,
            }}>
              SOBRE MI
            </Typography>
            <Box sx={{
              width: '50px',
              height: '3px',
              backgroundColor: '#352b66',

            }}>
            </Box>

          </Box>

          <Typography sx={{
            color: '#352b66',
            fontSize: 'clamp(1.75rem, 4.2vw, 3.125rem)',
            fontWeight: 'bold',
          }}>
            Hola!, soy Noctis!
          </Typography>

          <Typography sx={{
            color: '#352b66',
            fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' },
          }}>
            Un artista digital y Programador de Paginas Web apasionado por crear ilustraciones y diseños que transmitan emociones. Mi objetivo es dar vida a tus ideas y convertirlas en obras de arte únicas y personalizadas.

          </Typography>

          <Box sx={{
            py: 2,
          }}>
            <Button component={Link} to='/SobreMi2' sx={{
                borderRadius: '30px',
                border: '1px solid rgb(181, 135, 246)',
                backgroundColor: 'transparent',
                color: '#352b66',

                "&:hover": {
                  backgroundColor: 'rgb(181, 135, 246)',
                  color: '#fff',
                }

              }}>
              Conoce mas sobre Mi
            </Button>
          </Box>

        </Box>



      </Container>

    </Box>
  )
}
export default SobreMi