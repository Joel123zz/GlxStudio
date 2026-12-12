import { Box, Container, Typography } from "@mui/material"

function ProyectosDestacados() {
  return (
    <Box
      sx={{
        minHeight: '520px',
        backgroundColor: 'rgb(255, 255, 255)',
        py: 6,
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
        }}>

          <Box>

            <Typography sx={{
              color: '#352b66',
              fontSize: '15px',
              fontWeight: 'bold',
              py: 1,
            }}>
              ILUSTRACIONES DESTACADAS
            </Typography>

          </Box>

          <Box>

            <Typography sx={{
              color: '#352b66',
              fontSize: '50px',
              fontWeight: 'bold',
            }}>
              Un vistazo a mi trabajo
            </Typography>

          </Box>

        </Box>

        <Box sx={{

          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',

        }}>
          <Box sx={{
            width: '20%',
            height: '200px',
            backgroundColor: '#7c4dff',
            display: 'flex',
            borderRadius: '10px',
            backgroundImage: `url(src/assets/ralseiReference.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
            margin: '30px 0px'
          }}>
          </Box>

          <Box sx={{
            width: '20%',
            height: '200px',
            backgroundColor: '#7c4dff',
            display: 'flex',
            borderRadius: '10px',
            backgroundImage: `url(src/assets/halloween2.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
            margin: '30px 0px'
          }}>
          </Box>

          <Box sx={{
            width: '20%',
            height: '200px',
            backgroundColor: '#7c4dff',
            display: 'flex',
            borderRadius: '10px',
            backgroundImage: `url(src/assets/halloweenSpecial.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
            margin: '30px 0px'
          }}>
          </Box>

          <Box sx={{
            width: '20%',
            height: '200px',
            backgroundColor: '#7c4dff',
            display: 'flex',
            borderRadius: '10px',
            backgroundImage: `url(src/assets/ralsei.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
            margin: '30px 0px'
          }}>
          </Box>

        </Box>





      </Container>

    </Box>
  )
}
export default ProyectosDestacados