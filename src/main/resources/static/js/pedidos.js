const API_PEDIDOS = '/api/pedidos';
const API_CLIENTES = '/api/clientes';
const API_PRODUCTOS = '/api/productos';

let carrito = [];
let modalEstado;

document.addEventListener('DOMContentLoaded', () => {
    modalEstado = new bootstrap.Modal(document.getElementById('modalEstado'));
    
    const ahora = new Date();
    document.getElementById('fecha').value = ahora.toLocaleString();

    cargarClientes();
    cargarProductos();
    listarPedidos();
});

// --- CARGA DE COMBOS ---
function cargarClientes() {
    fetch(API_CLIENTES).then(res => res.json()).then(data => {
        const select = document.getElementById('clienteId');
        data.forEach(c => select.innerHTML += `<option value="${c.id}">${c.nombre} (${c.identificacion})</option>`);
    });
}

function cargarProductos() {
    fetch(API_PRODUCTOS).then(res => res.json()).then(data => {
        const select = document.getElementById('productoSelect');
        data.forEach(p => {
            if (p.disponible) {
                select.innerHTML += `<option value="${p.id}" data-precio="${p.precio}" data-nombre="${p.nombre}">${p.nombre} - $${p.precio}</option>`;
            }
        });
    });
}

// --- LÓGICA DEL CARRITO ---
function agregarAlCarrito() {
    const select = document.getElementById('productoSelect');
    const prodId = select.value;
    const cantidad = parseInt(document.getElementById('cantidad').value);

    if (!prodId || cantidad <= 0) {
        alert('Seleccione un producto y una cantidad válida (mayor a 0).');
        return;
    }

    const option = select.options[select.selectedIndex];
    const nombre = option.dataset.nombre;
    const precio = parseFloat(option.dataset.precio);

    const existente = carrito.find(item => item.producto.id == prodId);
    if (existente) {
        existente.cantidad += cantidad;
        existente.subtotal = existente.cantidad * existente.precioUnitario;
    } else {
        carrito.push({
            producto: { id: parseInt(prodId), nombre: nombre },
            cantidad: cantidad,
            precioUnitario: precio,
            subtotal: cantidad * precio
        });
    }

    actualizarTablaCarrito();
}

function actualizarTablaCarrito() {
    const tbody = document.getElementById('carritoBody');
    tbody.innerHTML = '';
    
    let total = 0;
    
    if (carrito.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No hay productos en el pedido</td></tr>`;
    } else {
        carrito.forEach((item, index) => {
            total += item.subtotal;
            tbody.innerHTML += `
                <tr>
                    <td>${item.producto.nombre}</td>
                    <td>$${item.precioUnitario.toFixed(2)}</td>
                    <td>
                        <input type="number" class="form-control form-control-sm" style="width:80px" 
                               value="${item.cantidad}" min="1" onchange="cambiarCantidad(${index}, this.value)">
                    </td>
                    <td>$${item.subtotal.toFixed(2)}</td>
                    <td><button class="btn btn-sm btn-danger" onclick="eliminarDelCarrito(${index})"><i class="bi bi-trash"></i></button></td>
                </tr>
            `;
        });
    }
    
    document.getElementById('totalPedido').innerText = `$${total.toFixed(2)}`;
}

function cambiarCantidad(index, nuevaCantidad) {
    const cant = parseInt(nuevaCantidad);
    if (cant > 0) {
        carrito[index].cantidad = cant;
        carrito[index].subtotal = cant * carrito[index].precioUnitario;
        actualizarTablaCarrito();
    }
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarTablaCarrito();
}

// --- REGISTRAR PEDIDO (ACTUALIZADO PARA EL DTO) ---
function registrarPedido() {
    const numeroPedido = document.getElementById('numeroPedido').value;
    const clienteId = document.getElementById('clienteId').value;

    if (!numeroPedido || !clienteId) {
        alert('Complete el número de pedido y seleccione un cliente.');
        return;
    }
    if (carrito.length === 0) {
        alert('RN1: El pedido debe tener al menos un producto.');
        return;
    }

    // ESTRUCTURA PARA EL NUEVO DTO (PedidoRequest)
    const pedidoData = {
        numeroPedido: numeroPedido,
        clienteId: parseInt(clienteId), // Ahora es un Long directo
        detalles: carrito.map(item => ({
            productoId: item.producto.id, // Ahora es un Long directo
            cantidad: item.cantidad,
            precioUnitario: item.precioUnitario
        }))
    };

    fetch(API_PEDIDOS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pedidoData)
    }).then(async res => {
        if (res.ok) {
            alert('¡Pedido registrado con éxito!');
            carrito = [];
            actualizarTablaCarrito();
            document.getElementById('numeroPedido').value = '';
            listarPedidos();
        } else {
            const errorMsg = await res.text();
            alert('Error del servidor: ' + errorMsg);
        }
    });
}

// --- LISTAR PEDIDOS ---
function listarPedidos() {
    fetch(API_PEDIDOS).then(res => res.json()).then(data => {
        const tbody = document.getElementById('tablaPedidos');
        tbody.innerHTML = '';
        data.forEach(p => {
            let badgeClass = 'bg-secondary';
            if (p.estado === 'PENDIENTE') badgeClass = 'bg-warning text-dark';
            if (p.estado === 'EN_PREPARACION') badgeClass = 'bg-info text-dark';
            if (p.estado === 'LISTO') badgeClass = 'bg-primary';
            if (p.estado === 'ENTREGADO') badgeClass = 'bg-success';
            if (p.estado === 'CANCELADO') badgeClass = 'bg-danger';

            tbody.innerHTML += `
                <tr>
                    <td>${p.numeroPedido}</td>
                    <td>${p.cliente ? p.cliente.nombre : 'N/A'}</td>
                    <td>${new Date(p.fecha).toLocaleString()}</td>
                    <td>$${p.total.toFixed(2)}</td>
                    <td><span class="badge ${badgeClass}">${p.estado}</span></td>
                    <td>
                        <button class="btn btn-sm btn-warning" onclick="abrirModalEstado(${p.id}, '${p.estado}')">
                            <i class="bi bi-arrow-repeat"></i> Estado
                        </button>
                    </td>
                </tr>
            `;
        });
    });
}

// --- CAMBIAR ESTADO ---
function abrirModalEstado(id, estadoActual) {
    document.getElementById('pedidoEstadoId').value = id;
    document.getElementById('nuevoEstado').value = estadoActual;
    modalEstado.show();
}

function actualizarEstado() {
    const id = document.getElementById('pedidoEstadoId').value;
    const nuevoEstado = document.getElementById('nuevoEstado').value;

    fetch(`${API_PEDIDOS}/${id}/estado?nuevoEstado=${nuevoEstado}`, {
        method: 'PATCH'
    }).then(res => {
        if (res.ok) {
            modalEstado.hide();
            listarPedidos();
            alert('Estado actualizado correctamente.');
        } else {
            alert('Error al actualizar el estado.');
        }
    });
}