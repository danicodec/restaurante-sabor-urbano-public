const API_URL = '/api/categorias';
let modal;

document.addEventListener('DOMContentLoaded', () => {
    modal = new bootstrap.Modal(document.getElementById('modalCategoria'));
    listarCategorias();
});

// 1. LISTAR
function listarCategorias() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const tbody = document.getElementById('tablaCategorias');
            tbody.innerHTML = '';
            data.forEach(cat => {
                tbody.innerHTML += `
                    <tr>
                        <td>${cat.id}</td>
                        <td>${cat.codigo}</td>
                        <td>${cat.nombre}</td>
                        <td>${cat.descripcion || ''}</td>
                        <td>${cat.activo ? '<span class="badge bg-success">Activo</span>' : '<span class="badge bg-danger">Inactivo</span>'}</td>
                        <td>
                            <button class="btn btn-sm btn-warning" onclick="abrirModalEditar(${cat.id})"><i class="bi bi-pencil"></i></button>
                            <button class="btn btn-sm btn-danger" onclick="eliminarCategoria(${cat.id})"><i class="bi bi-trash"></i></button>
                        </td>
                    </tr>
                `;
            });
        });
}

// 2. ABRIR MODAL PARA CREAR
function abrirModalCrear() {
    document.getElementById('formCategoria').reset();
    document.getElementById('categoriaId').value = '';
    document.getElementById('modalTitulo').innerText = 'Nueva Categoría';
    document.getElementById('activo').checked = true;
    modal.show();
}

// 3. ABRIR MODAL PARA EDITAR
function abrirModalEditar(id) {
    fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then(cat => {
            document.getElementById('categoriaId').value = cat.id;
            document.getElementById('codigo').value = cat.codigo;
            document.getElementById('nombre').value = cat.nombre;
            document.getElementById('descripcion').value = cat.descripcion || '';
            document.getElementById('activo').checked = cat.activo;
            document.getElementById('modalTitulo').innerText = 'Editar Categoría';
            modal.show();
        });
}

// 4. GUARDAR (Crear o Editar)
function guardarCategoria() {
    const id = document.getElementById('categoriaId').value;
    const categoria = {
        codigo: document.getElementById('codigo').value,
        nombre: document.getElementById('nombre').value,
        descripcion: document.getElementById('descripcion').value,
        activo: document.getElementById('activo').checked
    };

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(categoria)
    }).then(res => {
        if (res.ok) {
            modal.hide();
            listarCategorias();
            alert('Categoría guardada con éxito');
        } else {
            alert('Error al guardar la categoría');
        }
    });
}

// 5. ELIMINAR
function eliminarCategoria(id) {
    if (confirm('¿Estás seguro de eliminar esta categoría?')) {
        fetch(`${API_URL}/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) {
                    listarCategorias();
                    alert('Categoría eliminada');
                }
            });
    }
}