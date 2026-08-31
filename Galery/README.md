# Galería de Imágenes - Proyecto Académico

## Objetivo

Aplicar conceptos fundamentales de JavaScript moderno como Promises, async/await, fetch, try/catch y manipulación del DOM para construir una aplicación que consume una API REST y muestra dinámicamente una galería de imágenes.

## API utilizada

- JSONPlaceholder: https://jsonplaceholder.typicode.com/photos
- Proporciona 5000 fotografías ficticias.
- No requiere autenticación ni API keys.
- Su formato de respuesta es JSON.

## Tecnologías

- HTML5
- CSS3
- JavaScript Vanilla (ES6+)
- Fetch API
- async/await
- DOM API

## Estructura de carpetas

```text
galeria-imagenes/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Instrucciones para ejecutar

1. Descarga o clona el proyecto.
2. Abre la carpeta final.
3. Ejecuta `index.html` en tu navegador.
4. La página cargará las primeras 10 imágenes desde la API.

## Explicación breve de fetch

`fetch()` es una función nativa de JavaScript que permite hacer peticiones HTTP. Devuelve una Promise y nos permite obtener datos desde una API.

## Explicación breve de Promise

Una Promise representa el resultado de una operación asincrónica. Puede resolverse correctamente o rechazarse con un error.

## Explicación breve de async/await

`async/await` es una sintaxis moderna para trabajar con Promises de manera más legible. Permite esperar una respuesta antes de continuar con la siguiente instrucción.

## Explicación breve de try/catch

`try/catch` se usa para controlar errores. Si la operación falla, el error puede capturarse y mostrarse sin romper la aplicación.

## Explicación breve de DOM

El DOM (Document Object Model) representa la estructura del documento HTML. Con JavaScript puedes crear, modificar y eliminar elementos dinámicamente.

## Cómo funciona el proyecto

1. La página carga.
2. Se muestra el mensaje de carga.
3. Se realiza un `fetch()` a la API.
4. Se valida `response.ok`.
5. Se convierte la respuesta con `response.json()`.
6. Se toman las primeras 10 fotos.
7. Se generan tarjetas dinámicamente con `document.createElement()` y `appendChild()`.
8. Si ocurre un error, se muestra un mensaje de error.

## Nota

Este proyecto está pensado como ejemplo educativo y no requiere dependencias ni configuración adicional.
