# Pokédex

## Objetivo
Esta aplicación busca practicar conceptos básicos de JavaScript en el navegador usando una API REST pública. La idea es consultar información de un Pokémon, procesar la respuesta JSON y renderizar una tarjeta con sus datos.

## API utilizada
Se utiliza la API pública de PokéAPI:

- https://pokeapi.co/api/v2/pokemon/
- https://pokeapi.co/api/v2/pokemon/{nombre}

No requiere clave API.

## Tecnologías
- HTML5
- CSS3
- JavaScript vanilla
- Fetch API

## Estructura del proyecto
```text
pokedex/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Cómo ejecutar el proyecto
1. Abre la carpeta del proyecto en tu editor.
2. Ejecuta un servidor local simple desde la raíz del proyecto, por ejemplo:

```bash
python -m http.server 8000
```

3. Abre tu navegador en:

```text
http://localhost:8000
```

## Conceptos de JavaScript utilizados
- fetch()
- Promises
- async / await
- try / catch
- response.ok
- response.json()
- manejo de eventos
- manipulación del DOM
- trabajo con arrays y objetos

## Flujo de funcionamiento
1. El usuario escribe el nombre o número del Pokémon.
2. Presiona Buscar o pulsa Enter.
3. El código valida que el campo no esté vacío.
4. Se realiza una petición con fetch() a la API.
5. La respuesta se espera con await.
6. Se verifica response.ok para confirmar que la solicitud fue exitosa.
7. Se convierten los datos con response.json().
8. Se procesa la estructura de la API.
9. Se crea una tarjeta HTML con DOM.
10. Se muestra la información en la interfaz.
11. Si no existe o hay un error de red, se presenta un mensaje amigable.

## Funcionalidades implementadas
- Búsqueda por nombre del Pokémon
- Búsqueda por número o ID
- Validación del campo vacío
- Mensaje de carga mientras se realiza la petición
- Mensaje si el Pokémon no existe
- Mensaje si hay un error de conexión o API
- Renderizado de tarjeta con información:
  - nombre
  - número
  - imagen oficial
  - tipos
  - habilidades
  - estadísticas
  - altura
  - peso
- Diseño responsivo y limpio
