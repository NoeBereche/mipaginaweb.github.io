const selectId = document.getElementById('selectId');
const descripcion = document.getElementById('descripcion');
const precio = document.getElementById('precio');

// Llena el desplegable con los productos del servidor
async function cargarProductos() {
    const respuesta = await fetch('/api/productos');
    const productos = await respuesta.json();

    selectId.innerHTML = '<option value="">Elige un producto</option>';
    productos.forEach(p => {
        selectId.innerHTML += `<option value="${p.id}">${p.id} - ${p.descripcion}</option>`;
    });
}

// Al elegir un Id, trae la descripción y el precio
async function mostrarProducto() {
    if (selectId.value === '') {
        descripcion.value = '';
        precio.value = '';
        return;
    }
    const respuesta = await fetch('/api/productos/' + selectId.value);
    const producto = await respuesta.json();

    descripcion.value = producto.descripcion;
    precio.value = producto.precio.toFixed(2);
}

selectId.addEventListener('change', mostrarProducto);
cargarProductos();
const cantidad = document.getElementById('cantidad');
const tablaCarrito = document.getElementById('tablaCarrito');
const total = document.getElementById('total');

// Dibuja la tabla con lo que hay en el carrito del servidor
function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
}

async function mostrarCarrito() {
    const respuesta = await fetch('/api/carrito');
    const datos = await respuesta.json();

    tablaCarrito.innerHTML = '';
    datos.items.forEach(f => {
        tablaCarrito.innerHTML += `
            <tr>
                <td>${f.item}</td>
                <td>${escapar(f.fecha || '-')}</td>
                <td>${escapar(f.cliente || '-')}</td>
                <td>${escapar(f.telefono || '-')}</td>
                <td>P${f.id_producto}</td>
                <td>${f.descripcion}</td>
                <td>${f.cantidad}</td>
                <td>${f.precio.toFixed(2)}</td>
                <td>${f.subtotal.toFixed(2)}</td>
            </tr>`;
    });
    total.textContent = datos.total.toFixed(2);
}
// Añadir: manda el producto y la cantidad al servidor
async function anadir() {
    if (selectId.value === '') {
        alert('Elige un producto');
        return;
    }
    await fetch('/api/carrito', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            id_producto: Number(selectId.value),
            cantidad: Number(cantidad.value),
            cliente: document.getElementById('cliente').value.trim(),
            telefono: document.getElementById('telefono').value.trim()
        })
    });
    mostrarCarrito();
}

document.getElementById('btnAnadir').addEventListener('click', anadir);
mostrarCarrito();

// Limpiar: deja el formulario como al inicio
function limpiar() {
    document.getElementById('cliente').value = '';
    document.getElementById('telefono').value = '';
    selectId.value = '';
    descripcion.value = '';
    precio.value = '';
    cantidad.value = 1;
}
document.getElementById('btnLimpiar').addEventListener('click', limpiar);

// Actualiza la tabla cada 3 segundos
setInterval(mostrarCarrito, 3000);

// Vaciar registro: borra todas las filas del servidor
async function vaciar() {
    if (!confirm('¿Seguro que quieres vaciar todo el registro?')) return;
    await fetch('/api/carrito', { method: 'DELETE' });
    mostrarCarrito();
}

document.getElementById('btnVaciar').addEventListener('click', vaciar);