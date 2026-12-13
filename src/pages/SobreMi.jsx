import { Box, Container, Typography, Button, } from "@mui/material"
import { Link } from 'react-router-dom'

function SobreMi() {
  return (
    <Box
      sx={{
        minHeight: '520px',
        backgroundColor: 'rgb(230, 230, 248)',
        py: 6,
        boxShadow: '0px 20px 20px rgb(230, 230, 248)',
      }}
    >

      <Container maxWidth='lg' sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '50px',
      }}>


        <Box sx={{
          width: '50%',
          height: '500px',
          backgroundColor: '#7c4dff',
          display: 'flex',
          borderRadius: '10px',
          backgroundImage: `url(src/assets/icon1alt.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          boxShadow: '0px 10px 20px rgba(29, 29, 31, 0.3)',
          margin: '30px 0px'
        }}>

        </Box>

        <Box sx={{
          width: '50%',
        }}>
          <Box sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}>
            <Typography sx={{
              color: '#352b66',
              fontSize: '15px',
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
            fontSize: '50px',
            fontWeight: 'bold',
          }}>
            Hola!, soy **
          </Typography>

          <Typography sx={{
            color: '#352b66',
            fontSize: '20px',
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
              Conozcamonos
            </Button>
          </Box>

        </Box>



      </Container>

    </Box>
  )
}
export default SobreMi