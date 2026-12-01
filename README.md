# Panadería Santa Rosa

Sitio web de una panadería con un back-end en Node.js y Express.js que sirve el front-end y ofrece una API RESTful. Los datos se guardan en memoria, sin base de datos.

## Cómo ejecutarlo

1. Instala Node.js (versión LTS) desde https://nodejs.org
2. Abre una terminal en la carpeta `backend` y ejecuta:

```
npm install
node server.js
```

3. Abre en el navegador:
   - http://localhost:3000/index.html (inicio)
   - http://localhost:3000/pedidos.html (el cliente hace su pedido)
   - http://localhost:3000/compra.html (registro de compras del administrador)

## Estructura

```
index.html, productos.html, pedidos.html, contacto.html, compra.html
css/stylo.css
js/ (dato.js, pedidos.js, compra.js, app.js)
img/
backend/server.js
```

## Rutas de la API

| Método | Ruta | Descripción |
|---|---|---|
| GET | /api/productos | Lista todos los productos |
| GET | /api/productos/:id | Devuelve un producto |
| POST | /api/carrito | Añade una compra al registro |
| GET | /api/carrito | Devuelve el registro y el total |
| DELETE | /api/carrito | Vacía el registro |
| POST | /api/pedidos | Registra el pedido de un cliente |

## Ejemplos JSON

### GET /api/productos/7

Respuesta 200:

```json
{ "id": 7, "descripcion": "Sponge Cake", "precio": 55 }
```

Respuesta 404 si el id no existe:

```json
{ "mensaje": "Producto no encontrado" }
```

### POST /api/carrito

Petición:

```json
{ "id_producto": 7, "cantidad": 2, "cliente": "Ana Pérez", "telefono": "987654321" }
```

Respuesta 201:

```json
{
  "item": 1,
  "id_producto": 7,
  "descripcion": "Sponge Cake",
  "fecha": "30/11/2026, 18:45:10",
  "cliente": "Ana Pérez",
  "telefono": "987654321",
  "cantidad": 2,
  "precio": 55,
  "subtotal": 110
}
```

Respuesta 400 si la cantidad no es válida:

```json
{ "mensaje": "Cantidad no válida" }
```

Respuesta 404 si el producto no existe:

```json
{ "mensaje": "Producto no encontrado" }
```

### GET /api/carrito

Respuesta 200:

```json
{ "items": [ { "item": 1, "descripcion": "Sponge Cake", "cantidad": 2, "subtotal": 110 } ], "total": 110 }
```

### POST /api/pedidos

Petición:

```json
{
  "nombre": "Ana",
  "apellido": "Pérez",
  "telefono": "987654321",
  "items": [ { "nombre": "Alfajor", "cantidad": 3 } ]
}
```

Respuesta 201:

```json
{ "mensaje": "Pedido registrado" }
```

Respuesta 400 si faltan datos del cliente o el teléfono no es válido (9 dígitos y empieza con 9):

```json
{ "mensaje": "Datos del cliente no válidos" }
```

Respuesta 400 si el pedido viene vacío:

```json
{ "mensaje": "Pedido vacío" }
```

Respuesta 400 si una cantidad no es válida:

```json
{ "mensaje": "Cantidad no válida" }
```

Respuesta 404 si un producto no existe:

```json
{ "mensaje": "Producto no encontrado: Pan inventado" }
```
## Notas

- Los datos viven en memoria: al apagar el servidor, el registro se borra.
- No usa base de datos, autenticación, nube ni pagos.
