import { Box, Container, Typography } from "@mui/material"
import ralseiReference from '../assets/ralseiReference.png'
import halloween2 from '../assets/halloween2.png'
import halloweenSpecial from '../assets/halloweenSpecial.png'
import ralsei from '../assets/ralsei.png'

function ProyectosDestacados() {
  return (
    <Box
      sx={{
        minHeight: { xs: 'auto', md: '520px' },
        backgroundColor: 'rgb(255, 255, 255)',
        py: { xs: 4, sm: 5, md: 6 },
        boxShadow: '0px 0px 20px 0px rgb(230, 230, 248)',
      }}>

      <Container maxWidth='lg' sx={{
      }}>

        <Box sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
          py: 0,
          textAlign: 'center',
        }}>

          <Box>

            <Typography sx={{
              color: '#352b66',
              fontSize: { xs: '0.8125rem', sm: '0.9375rem' },
              fontWeight: 'bold',
              py: 1,
            }}>
              ILUSTRACIONES DESTACADAS
            </Typography>

          </Box>

          <Box>

            <Typography sx={{
              color: '#352b66',
              fontSize: { xs: '1.875rem', sm: '2.5rem', md: '3.125rem' },
              fontWeight: 'bold',
            }}>
              Un vistazo a mi trabajo
            </Typography>

          </Box>

        </Box>

        <Box sx={{

          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, 20%)' },
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: { xs: '20px', sm: '24px', md: 0 },
          mt: { xs: 3, md: 0 },

        }}>
          <Box sx={{
            width: '100%',
            maxWidth: { xs: '420px', sm: 'none' },
            justifySelf: 'center',
            height: { xs: 'auto', md: '200px' },
            aspectRatio: { xs: '4 / 3', md: 'auto' },
            backgroundColor: '#7c4dff',
            display: 'flex',
            borderRadius: '10px',
            backgroundImage: `url(${ralseiReference})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
            margin: { xs: 0, md: '30px 0px' }
          }}>
          </Box>

          <Box sx={{
            width: '100%',
            maxWidth: { xs: '420px', sm: 'none' },
            justifySelf: 'center',
            height: { xs: 'auto', md: '200px' },
            aspectRatio: { xs: '4 / 3', md: 'auto' },
            backgroundColor: '#7c4dff',
            display: 'flex',
            borderRadius: '10px',
            backgroundImage: `url(${halloween2})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
            margin: { xs: 0, md: '30px 0px' }
          }}>
          </Box>

          <Box sx={{
            width: '100%',
            maxWidth: { xs: '420px', sm: 'none' },
            justifySelf: 'center',
            height: { xs: 'auto', md: '200px' },
            aspectRatio: { xs: '4 / 3', md: 'auto' },
            backgroundColor: '#7c4dff',
            display: 'flex',
            borderRadius: '10px',
            backgroundImage: `url(${halloweenSpecial})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
            margin: { xs: 0, md: '30px 0px' }
          }}>
          </Box>

          <Box sx={{
            width: '100%',
            maxWidth: { xs: '420px', sm: 'none' },
            justifySelf: 'center',
            height: { xs: 'auto', md: '200px' },
            aspectRatio: { xs: '4 / 3', md: 'auto' },
            backgroundColor: '#7c4dff',
            display: 'flex',
            borderRadius: '10px',
            backgroundImage: `url(${ralsei})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
            margin: { xs: 0, md: '30px 0px' }
          }}>
          </Box>

        </Box>





      </Container>

    </Box>
  )
}
export default ProyectosDestacados