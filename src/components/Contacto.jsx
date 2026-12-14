import { Box, Container, Typography, Button, Link, Input,} from "@mui/material"
import gato from '../assets/gato.png'

function Contacto() {
  return (

    <Box
      sx={{
        minHeight: '350px',
        backgroundColor: 'rgb(230, 230, 248)',
        py: { xs: 4, sm: 5, md: 6 },
      }}
    >

      <Container maxWidth='lg' sx={{
      }}>

        <Box sx={{
          backgroundColor: 'rgb(71, 56, 138)',
          padding: { xs: '16px', sm: '24px', md: '20px' },
          borderRadius: '30px',
          width: '100%',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: { xs: 'center', md: 'flex-end' },
          alignItems: { xs: 'center', md: 'stretch' },
          gap: { xs: 3, md: 0 },
          backgroundImage: `url(${gato})`,
          backgroundSize: 'cover',
          backgroundPosition: { xs: 'right center', md: 'center' },
          backgroundRepeat: 'no-repeat',

        }}>

          <Box sx={{
            width: { xs: '100%', md: '33%' },
            minWidth: 0,
            textAlign: { xs: 'center', md: 'left' },
          }}>

            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: { xs: 'center', md: 'flex-start' },
            }}>

              <Typography sx={{
                color: '#ffffffea',
                letterSpacing: '5px',
                fontWeight: 'light',
                margin: '0.5rem',
              }}>

                CONTACTO
              </Typography>

              <Box sx={{
                backgroundColor: '#ffffff94',
                width: '3rem',
                height: '3px',
                flexShrink: 0,
              }}>

              </Box>

            </Box>

            <Box>


              <Typography sx={{
                color: '#ffffff',
                fontWeight: 'bold',
                fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
                margin: '0.5rem',
              }}>
                Hablemos sobre tu proximo proyecto
              </Typography>


            </Box>

            <Box>

              <Typography sx={{
                color: '#ffffffea',
                fontWeight: 'light',
                margin: '0.5rem',
              }}>
                Estoy abierto a proyectos. Si buscas comisionar, mi tabla de precios y menu estan en Vgen
              </Typography>

            </Box>

          </Box>

          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            width: { xs: '100%', md: '33%' },
            minWidth: 0,
            textAlign: 'center',
            alignItems: 'center',
            justifyContent: 'center',
          }}>

            <Typography component="span" sx={{
              color: '#ffffff',
              fontWeight: 'bold',
              fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
              margin: '0.5rem',
            }}>
              Contactame via {" "}

              <Typography component="span" sx={{
                color: 'rgb(135, 246, 154)',
                fontSize: 'inherit',
                fontWeight: 'inherit',
                textShadow: ' 0 0 5px rgb(135, 246, 154)'
              }}>
                VGEN
              </Typography>

            </Typography>

            <Button href="https://vgen.co/Noctis_Art" variant='contained'
              sx={{
                borderRadius: '30px',
                border: '1px solid rgb(135, 246, 154)',
                backgroundColor: 'rgb(135, 246, 154)',
                color: '#352b66',
                fontWeight: 'bold',

                "&:hover": {
                  backgroundColor: 'rgb(86, 184, 103)',
                  border: '1px solid rgb(86, 184, 103)',
                  color: '#fff',
                  boxShadow: ' 0 0 20px rgb(86, 184, 103)'
                }

              }}>
              VGEN
            </Button>

          </Box>

        </Box>

      </Container>

    </Box>
  )
}
export default Contacto