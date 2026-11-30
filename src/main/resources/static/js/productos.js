const API_URL = '/api/productos';
const API_CATEGORIAS = '/api/categorias';
let modal;

document.addEventListener('DOMContentLoaded', () => {
    modal = new bootstrap.Modal(document.getElementById('modalProducto'));
    listarProductos();
    cargarCategorias();
});

// Cargar el select de categorías
function cargarCategorias() {
    fetch(API_CATEGORIAS)
        .then(res => res.json())
        .then(data => {
            const select = document.getElementById('categoriaId');
            data.forEach(cat => {
                select.innerHTML += `<option value="${cat.id}">${cat.nombre}</option>`;
            });
        });
}

// Listar productos
function listarProductos() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const tbody = document.getElementById('tablaProductos');
            tbody.innerHTML = '';
            data.forEach(prod => {
                tbody.innerHTML += `
                    <tr>
                        <td>${prod.id}</td>
                        <td>${prod.codigo}</td>
                        <td>${prod.nombre}</td>
                        <td>${prod.categoria ? prod.categoria.nombre : 'Sin categoría'}</td>
                        <td>$${prod.precio.toFixed(2)}</td>
                        <td>${prod.disponible ? '<span class="badge bg-success">Sí</span>' : '<span class="badge bg-danger">No</span>'}</td>
                        <td>
                            <button class="btn btn-sm btn-warning" onclick="abrirModalEditar(${prod.id})"><i class="bi bi-pencil"></i></button>
                            <button class="btn btn-sm btn-danger" onclick="eliminarProducto(${prod.id})"><i class="bi bi-trash"></i></button>
                        </td>
                    </tr>
                `;
            });
        });
}

function abrirModalCrear() {
    document.getElementById('formProducto').reset();
    document.getElementById('productoId').value = '';
    document.getElementById('modalTitulo').innerText = 'Nuevo Producto';
    document.getElementById('disponible').checked = true;
    modal.show();
}

function abrirModalEditar(id) {
    fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then(prod => {
            document.getElementById('productoId').value = prod.id;
            document.getElementById('codigo').value = prod.codigo;
            document.getElementById('nombre').value = prod.nombre;
            document.getElementById('descripcion').value = prod.descripcion || '';
            document.getElementById('precio').value = prod.precio;
            document.getElementById('categoriaId').value = prod.categoria ? prod.categoria.id : '';
            document.getElementById('disponible').checked = prod.disponible;
            document.getElementById('modalTitulo').innerText = 'Editar Producto';
            modal.show();
        });
}

function guardarProducto() {
    const id = document.getElementById('productoId').value;
    const producto = {
        codigo: document.getElementById('codigo').value,
        nombre: document.getElementById('nombre').value,
        descripcion: document.getElementById('descripcion').value,
        precio: parseFloat(document.getElementById('precio').value),
        disponible: document.getElementById('disponible').checked,
        categoria: { id: parseInt(document.getElementById('categoriaId').value) }
    };

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto)
    }).then(res => {
        if (res.ok) {
            modal.hide();
            listarProductos();
            alert('Producto guardado con éxito');
        } else {
            alert('Error al guardar el producto');
        }
    });
}

function eliminarProducto(id) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
        fetch(`${API_URL}/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) {
                    listarProductos();
                    alert('Producto eliminado');
                }
            });
    }
}