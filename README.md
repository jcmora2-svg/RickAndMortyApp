# RickAndMortyApp

Esta aplicación móvil la desarrollé con **Ionic** y **Angular** para consumir datos externos y mostrar una lista de personajes de Rick y Morty junto con la información detallada de cada uno al seleccionarlo.

## API elegida
Para este proyecto elegí la **Rick and Morty API** (`https://rickandmortyapi.com/api`), ya que es pública, gratuita y devuelve la información en formato JSON sin requerir clave de acceso:
- `GET https://rickandmortyapi.com/api/character`: lo uso en la pantalla principal para traer el listado de personajes.
- `GET https://rickandmortyapi.com/api/character/:id`: lo uso en la pantalla de detalle para consultar los datos de un personaje específico según su ID.

## Estructura del proyecto
Organicé el código dentro de `src/app/` de la siguiente manera:
- `models/character.model.ts`: interfaces para definir la estructura de los personajes que llegan desde la API.
- `services/character.ts`: servicio donde realizo las peticiones HTTP con `HttpClient`.
- `pages/home/`: página principal con la lista de personajes.
- `pages/detail/`: página secundaria donde muestro la información completa del personaje elegido.

## Cómo ejecutar el proyecto
1. Clonar o descargar este repositorio y entrar a la carpeta del proyecto desde la terminal:
   ```bash
   cd RickAndMortyApp