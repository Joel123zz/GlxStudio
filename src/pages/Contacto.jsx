import { Box, Container, Typography, Button, Link, Input,} from "@mui/material"

function Contacto() {
  return (

    <Box
      sx={{
        minHeight: '350px',
        backgroundColor: 'rgb(230, 230, 248)',
        py: 6,
      }}
    >

      <Container maxWidth='lg' sx={{
      }}>

        <Box sx={{
          backgroundColor: 'rgb(71, 56, 138)',
          padding: '20px',
          borderRadius: '30px',
          width: '100%',
          display: 'flex',
          justifyContent: 'flex-end',
          backgroundImage: `url(src/assets/gato.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',

        }}>

          <Box sx={{
            width: '33%',
          }}>

            <Box sx={{
              display: 'flex',
              alignItems: 'center',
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
                height: '0.3vh',
              }}>

              </Box>

            </Box>

            <Box>


              <Typography sx={{
                color: '#ffffff',
                fontWeight: 'Bold',
                fontSize: '2rem',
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
            width: '33%',
            alignItems: 'center',
            justifyContent: 'center',
          }}>

            <Typography variant="span" sx={{
              color: '#ffffff',
              fontWeight: 'Bold',
              fontSize: '2rem',
              margin: '0.5rem',
            }}>
              Contactame via {" "}

              <Typography variant="span" sx={{
                color: 'rgb(135, 246, 154)',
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