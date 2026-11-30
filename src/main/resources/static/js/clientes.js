const API_URL = '/api/clientes';
let modal;

document.addEventListener('DOMContentLoaded', () => {
    modal = new bootstrap.Modal(document.getElementById('modalCliente'));
    listarClientes();
});

function listarClientes() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const tbody = document.getElementById('tablaClientes');
            tbody.innerHTML = '';
            data.forEach(cli => {
                tbody.innerHTML += `
                    <tr>
                        <td>${cli.id}</td>
                        <td>${cli.identificacion}</td>
                        <td>${cli.nombre}</td>
                        <td>${cli.telefono}</td>
                        <td>${cli.correo}</td>
                        <td>
                            <button class="btn btn-sm btn-warning" onclick="abrirModalEditar(${cli.id})"><i class="bi bi-pencil"></i></button>
                            <button class="btn btn-sm btn-danger" onclick="eliminarCliente(${cli.id})"><i class="bi bi-trash"></i></button>
                        </td>
                    </tr>
                `;
            });
        });
}

function abrirModalCrear() {
    document.getElementById('formCliente').reset();
    document.getElementById('clienteId').value = '';
    document.getElementById('modalTitulo').innerText = 'Nuevo Cliente';
    modal.show();
}

function abrirModalEditar(id) {
    fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then(cli => {
            document.getElementById('clienteId').value = cli.id;
            document.getElementById('identificacion').value = cli.identificacion;
            document.getElementById('nombre').value = cli.nombre;
            document.getElementById('telefono').value = cli.telefono;
            document.getElementById('correo').value = cli.correo;
            document.getElementById('modalTitulo').innerText = 'Editar Cliente';
            modal.show();
        });
}

function guardarCliente() {
    const id = document.getElementById('clienteId').value;
    const cliente = {
        identificacion: document.getElementById('identificacion').value,
        nombre: document.getElementById('nombre').value,
        telefono: document.getElementById('telefono').value,
        correo: document.getElementById('correo').value
    };

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cliente)
    }).then(res => {
        if (res.ok) {
            modal.hide();
            listarClientes();
            alert('Cliente guardado con éxito');
        } else {
            alert('Error al guardar el cliente');
        }
    });
}

function eliminarCliente(id) {
    if (confirm('¿Estás seguro de eliminar este cliente?')) {
        fetch(`${API_URL}/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) {
                    listarClientes();
                    alert('Cliente eliminado');
                }
            });
    }
}