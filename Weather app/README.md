# Clima Ciudades

Aplicación web académica para consultar la temperatura actual de una ciudad utilizando las APIs REST de OpenWeather.

## Objetivo

Practicar `fetch`, Promises, `async/await`, `try/catch`, manejo de errores HTTP y manipulación del DOM con JavaScript vanilla.

## APIs utilizadas

1. **Geocoding API**: busca una ciudad y devuelve su latitud y longitud.
   `https://api.openweathermap.org/geo/1.0/direct`
2. **Current Weather API**: consulta las condiciones actuales usando las coordenadas.
   `https://api.openweathermap.org/data/2.5/weather`

## Tecnologías

- HTML5
- CSS3
- JavaScript ES Modules (vanilla)

## Estructura

```text
clima-ciudades/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── config.example.js
│   └── config.js
├── .gitignore
└── README.md
```

## Configurar la API key

1. Crea una cuenta en [OpenWeather](https://openweathermap.org/) y genera una API key.
2. Abre `js/config.js`.
3. Reemplaza `TU_API_KEY_AQUI` por tu clave real:

```js
const API_KEY = "TU_API_KEY_REAL";
```

El archivo `js/config.js` está incluido en `.gitignore`, por lo que no debe subirse al repositorio. Nunca publiques credenciales reales. `config.example.js` sirve como referencia para otros desarrolladores.

## Ejecutar el proyecto

Como el navegador puede bloquear módulos al abrir `index.html` directamente, inicia un servidor local desde la carpeta `clima-ciudades`. Por ejemplo, con Python instalado:

```bash
python -m http.server 5500
```

Luego visita `http://localhost:5500` en el navegador. También puedes usar la extensión Live Server de VS Code.

## Conceptos practicados

- **fetch**: realiza peticiones HTTP a las APIs de OpenWeather.
- **Promise**: `fetch()` devuelve una Promise que representa el resultado futuro de la petición.
- **async/await**: `searchWeather`, `getCityCoordinates` y `getCurrentWeather` esperan las respuestas de forma legible.
- **try/catch**: captura errores de conexión, respuestas HTTP no exitosas y ciudades no encontradas.
- **response.ok**: comprueba explícitamente si la respuesta HTTP fue exitosa.
- **response.json()**: convierte el cuerpo de la respuesta en datos JavaScript.
- **DOM**: `querySelector`, `textContent`, `innerHTML` y `classList` actualizan la interfaz sin recargar la página.

La temperatura recibida está en Kelvin porque la API utiliza la unidad por defecto. Se convierte a Celsius con `K - 273.15`.
