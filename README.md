# Actividad Módulo 11 - Servidor Express

## Descripción
Servidor REST desarrollado con Node.js y Express que implementa dos endpoints básicos:
- Obtener frases aleatorias
- Comparar dos valores (números o strings)

## Instalación y ejecución

### Paso 1: Instalar dependencias
Abrí una terminal en la carpeta del proyecto y ejecutá:
```bash
npm install
```

Esto va a instalar las dependencias necesarias (express y node-fetch).

### Paso 2: Iniciar el servidor
Ejecutá este comando para iniciar el servidor:
```bash
npm start
```

Vas a ver este mensaje en la terminal:
```
Servidor corriendo en http://localhost:3000
Endpoints disponibles:
  GET  http://localhost:3000/random-quote
  POST http://localhost:3000/comparar
```

¡Listo! El servidor ya está corriendo y listo para recibir peticiones.

### Paso 3: Probar los endpoints

Abrí una nueva terminal (dejá el servidor corriendo en la primera) y probá los endpoints:

#### Prueba 1: Obtener una frase aleatoria
```bash
curl http://localhost:3000/random-quote
```

**Respuesta esperada:**
```json
{
  "frase": "La vida es lo que te pasa mientras estás ocupado haciendo otros planes.",
  "autor": "John Lennon"
}
```

#### Prueba 2: Comparar números
```bash
curl -X POST http://localhost:3000/comparar -H "Content-Type: application/json" -d "{\"a\": 15, \"b\": 7}"
```

**Respuesta esperada:**
```json
{
  "comparando": {
    "a": 15,
    "b": 7
  },
  "resultado": {
    "mayor": 15,
    "tipo": "numero"
  }
}
```

#### Prueba 3: Comparar strings
```bash
curl -X POST http://localhost:3000/comparar -H "Content-Type: application/json" -d "{\"a\": \"hola\", \"b\": \"adios\"}"
```

**Respuesta esperada:**
```json
{
  "comparando": {
    "a": "hola",
    "b": "adios"
  },
  "resultado": {
    "mayor": "adios",
    "peso": 528,
    "tipo": "string"
  }
}
```

**Nota sobre strings:** Se calcula el peso sumando los valores ASCII de cada carácter. Por ejemplo, "adios" tiene mayor peso que "hola".

## Endpoints

### GET /random-quote
Te devuelve una frase aleatoria desde la API de ZenQuotes.

**Request:**
```bash
GET http://localhost:3000/random-quote
```

**Response:**
```json
{
  "frase": "La vida es lo que te pasa mientras estás ocupado haciendo otros planes.",
  "autor": "John Lennon"
}
```

### POST /comparar
Compara dos valores y te devuelve el mayor. Soporta números y strings.

**Request (números):**
```bash
POST http://localhost:3000/comparar
Content-Type: application/json

{
  "a": 15,
  "b": 7
}
```

**Response (números):**
```json
{
  "comparando": {
    "a": 15,
    "b": 7
  },
  "resultado": {
    "mayor": 15,
    "tipo": "numero"
  }
}
```

**Request (strings):**
```bash
POST http://localhost:3000/comparar
Content-Type: application/json

{
  "a": "hola",
  "b": "adios"
}
```

**Response (strings):**
```json
{
  "comparando": {
    "a": "hola",
    "b": "adios"
  },
  "resultado": {
    "mayor": "adios",
    "peso": 528,
    "tipo": "string"
  }
}
```

**Nota:** Para strings, se calcula el peso sumando los valores ASCII de cada carácter. Es útil para comparar palabras por su "peso" total de caracteres.

## Prueba con Postman

### Configuración del endpoint POST

1. **Método:** Seleccioná `POST` en el dropdown de métodos
2. **URL:** `http://localhost:3000/comparar`
3. **Headers:** Agregá un header:
   - Key: `Content-Type`
   - Value: `application/json`
4. **Body:** 
   - Seleccioná la pestaña `Body`
   - Elegí la opción `raw`
   - En el dropdown de la derecha, seleccioná `JSON`
   
### Ejemplo 1: Comparar números

**Body (JSON):**
```json
{
  "a": 15,
  "b": 7
}
```

**Respuesta esperada:**
```json
{
  "comparando": {
    "a": 15,
    "b": 7
  },
  "resultado": {
    "mayor": 15,
    "tipo": "numero"
  }
}
```

### Ejemplo 2: Comparar strings

**Body (JSON):**
```json
{
  "a": "hola",
  "b": "adios"
}
```

**Respuesta esperada:**
```json
{
  "comparando": {
    "a": "hola",
    "b": "adios"
  },
  "resultado": {
    "mayor": "adios",
    "peso": 528,
    "tipo": "string"
  }
}
```

## Tecnologías
- Node.js
- Express.js
- node-fetch (para peticiones HTTP)

