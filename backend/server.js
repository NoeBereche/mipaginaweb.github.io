const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '..')));

let productos = [
    { id: 1, descripcion: 'Pan francés', precio: 0.50 },
    { id: 2, descripcion: 'Ciabatta', precio: 0.50 },
    { id: 3, descripcion: 'Caracol', precio: 0.50 },
    { id: 4, descripcion: 'Pan Integral', precio: 0.50 },
    { id: 5, descripcion: 'Pan Yema', precio: 0.50 },
    { id: 6, descripcion: 'Pan Chapla', precio: 0.50 },
    { id: 7, descripcion: 'Sponge Cake', precio: 55.00 },
    { id: 8, descripcion: 'Pastel de Chocolate', precio: 50.00 },
    { id: 9, descripcion: 'Pastel Tres Leches', precio: 55.00 },
    { id: 10, descripcion: 'Pastel de Fresa', precio: 50.00 },
    { id: 11, descripcion: 'Caramandunga', precio: 1.00 },
    { id: 12, descripcion: 'Alfajor', precio: 1.00 },
    { id: 13, descripcion: 'Orejitas de Hojaldre', precio: 1.00 }
];

app.get('/api/productos', (req, res) => {
    res.json(productos);
});

app.get('/api/productos/:id', (req, res) => {
    const producto = productos.find(p => p.id === Number(req.params.id));
    if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' });
    res.json(producto);
});
let carrito = [];

app.post('/api/carrito', (req, res) => {
    const { id_producto, cantidad } = req.body;
    const producto = productos.find(p => p.id === Number(id_producto));
    if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' });
    if (!Number.isInteger(cantidad) || cantidad < 1) {
        return res.status(400).json({ mensaje: 'Cantidad no válida' });
    }
    const fila = {
        item: carrito.length + 1,
        id_producto: producto.id,
        descripcion: producto.descripcion,
        fecha: new Date().toLocaleString('es-PE', { timeZone: 'America/Lima' }),
        cliente: String(req.body.cliente || ''),
        telefono: String(req.body.telefono || ''),
        cantidad: cantidad,
        precio: producto.precio,
        subtotal: Math.round(producto.precio * cantidad * 100) / 100
    };
    carrito.push(fila);
    res.status(201).json(fila);
});

app.get('/api/carrito', (req, res) => {
    const total = Math.round(carrito.reduce((suma, f) => suma + f.subtotal, 0) * 100) / 100;
    res.json({ items: carrito, total: total });
});

app.delete('/api/carrito', (req, res) => {
    carrito = [];
    res.json({ mensaje: 'Carrito vacío' });
});
app.post('/api/pedidos', (req, res) => {
    const { nombre, apellido, telefono, items } = req.body;

    if (String(nombre || '').trim() === '' || String(apellido || '').trim() === ''
        || !/^9\d{8}$/.test(String(telefono || ''))) {
        return res.status(400).json({ mensaje: 'Datos del cliente no válidos' });
    }
    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ mensaje: 'Pedido vacío' });
    }

    // Primero se revisa todo el pedido y recién después se guarda
    const validos = [];
    for (const it of items) {
        const producto = productos.find(p => p.descripcion === it.nombre);
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado: ' + it.nombre });
        }
        const cantidad = Number(it.cantidad);
        if (!Number.isInteger(cantidad) || cantidad < 1) {
            return res.status(400).json({ mensaje: 'Cantidad no válida' });
        }
        validos.push({ producto: producto, cantidad: cantidad });
    }

    const cliente = String(nombre).trim() + ' ' + String(apellido).trim();
    validos.forEach(v => {
        carrito.push({
            item: carrito.length + 1,
            id_producto: v.producto.id,
            descripcion: v.producto.descripcion,
            fecha: new Date().toLocaleString('es-PE', { timeZone: 'America/Lima' }),
            cliente: cliente,
            telefono: String(telefono),
            cantidad: v.cantidad,
            precio: v.producto.precio,
            subtotal: Math.round(v.producto.precio * v.cantidad * 100) / 100
        });
    });
    res.status(201).json({ mensaje: 'Pedido registrado' });
});
app.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
});