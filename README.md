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
