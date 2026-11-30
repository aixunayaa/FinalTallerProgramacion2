# API Hotel - Habitaciones

API RESTful con **Node.js + Express** para gestionar las habitaciones de un hotel, con autenticación JWT,
persistencia intercambiable (MongoDB o archivo JSON) y generación de un CSV con datos de la PokeAPI.

## Requisitos

- Node.js 18 o superior (se usa `fetch` nativo)
- npm
- (Opcional) Una base en MongoDB Atlas

## Instalación

```bash
npm install
```

Crear el archivo `.env` a partir del ejemplo:

```bash
cp .env.example .env
```

| Variable      | Descripción                                   | Por defecto   |
|---------------|-----------------------------------------------|---------------|
| `PORT`        | Puerto del servidor                           | `3000`        |
| `JWT_SECRET`  | Clave para firmar/verificar los JWT           | `supersecret` |
| `DB_PROVIDER` | Persistencia: `json` o `mongo`                | `json`        |
| `MONGO_URI`   | Cadena de conexión (solo si `DB_PROVIDER=mongo`) | -          |

> Si no se crea el `.env`, el proyecto arranca igual con los valores por defecto (modo JSON).

## Ejecución con JSON (archivo local)

```env
PORT=3000
JWT_SECRET=supersecret
DB_PROVIDER=json
```

```bash
npm start
```

Los datos se guardan en `database/database.json`.

## Ejecución con MongoDB

```env
PORT=3000
JWT_SECRET=supersecret
DB_PROVIDER=mongo
MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/hotel
```

```bash
npm start
```

Las habitaciones se guardan en la colección `habitaciones`. En este modo el `id` es un ObjectId; en modo JSON es un UUID.

## Endpoints

Base: `http://localhost:3000/api/v1`

| Método | Ruta                 | Descripción          | Auth | Respuestas        |
|--------|----------------------|----------------------|------|-------------------|
| POST   | `/habitaciones`      | Crear habitación     | No   | 201, 400          |
| GET    | `/habitaciones`      | Listar habitaciones  | No   | 200               |
| GET    | `/habitaciones/:id`  | Obtener habitación   | No   | 200, 404          |
| PUT    | `/habitaciones/:id`  | Editar habitación    | Sí   | 200, 400, 401, 403, 404 |
| DELETE | `/habitaciones/:id`  | Eliminar habitación  | Sí   | 204, 401, 403, 404 |
| GET    | `/pokemon/csv`       | Generar CSV Pokémon  | No   | 200, 502          |

### Habitación

```json
{
  "id": "uuid u ObjectId (autogenerado)",
  "nombre": "Suite 101",
  "plazasDisponibles": 2,
  "fechaAlta": "2026-11-30"
}
```

Reglas de negocio:

- `nombre`: requerido, no vacío.
- `plazasDisponibles`: requerido, entero mayor o igual a 0.
- `fechaAlta`: opcional, ISO8601. Si no se envía se asigna la fecha actual (`YYYY-MM-DD`).
- En el **PUT**, `plazasDisponibles` solo puede **permanecer igual** o **incrementarse exactamente en 1**
  respecto del valor almacenado (si vale 2: válidos 2 y 3; inválidos 1, 4, 10...).

### Autenticación

Las rutas PUT y DELETE requieren el header:

```
Authorization: Bearer <token>
```

- Sin token o con formato incorrecto → **401**
- Token inválido o expirado → **403**

Generar un token de prueba (firmado con el `JWT_SECRET` configurado, válido 1 hora):

```bash
npm run token
```

### Formato de errores

Todas las respuestas de error tienen el formato:

```json
{
  "statusCode": 400,
  "error": "Mensaje descriptivo"
}
```

### CSV de Pokémon

`GET /api/v1/pokemon/csv` consulta **secuencialmente** (async/await) `https://pokeapi.co/api/v2/pokemon/{id}`
para los IDs 1 a 15, genera un CSV con las columnas `id,name,height,weight,base_experience`,
lo guarda en `database/pokemon_15.csv` y lo devuelve con `Content-Type: text/csv` (descarga como adjunto).

## Pruebas

El archivo `tests/test.endpoints.http` contiene las pruebas para la extensión **REST Client** de VS Code.
Incluye los comentarios para generar el JWT. Ejecutar las requests en orden con el servidor levantado.

## Estructura

```
├── app.js                  # Configuración de Express (middlewares y rutas)
├── index.js                # Punto de entrada: conexión a la DB y arranque
├── config/                 # Variables de entorno
├── controllers/            # Capa HTTP (request/response)
├── middlewares/            # authMiddleware (JWT) y manejo de errores
├── models/                 # Modelo Mongoose de Habitación
├── repository/             # Persistencia Mongo / JSON (seleccionada por DB_PROVIDER)
├── routes/                 # Definición de rutas
├── services/               # Reglas de negocio y consumo de la PokeAPI
├── utils/                  # HttpError
├── scripts/                # generarToken.js (JWT de prueba)
├── database/               # database.json y pokemon_15.csv
└── tests/                  # test.endpoints.http
```
