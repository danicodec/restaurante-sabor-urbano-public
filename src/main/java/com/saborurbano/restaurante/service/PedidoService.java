package com.saborurbano.restaurante.service;

import com.saborurbano.restaurante.model.Cliente;
import com.saborurbano.restaurante.model.DetallePedido;
import com.saborurbano.restaurante.model.Pedido;
import com.saborurbano.restaurante.model.Producto;
import com.saborurbano.restaurante.repository.ClienteRepository;
import com.saborurbano.restaurante.repository.PedidoRepository;
import com.saborurbano.restaurante.repository.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PedidoService {

    @Autowired
    private PedidoRepository pedidoRepository;

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private ClienteRepository clienteRepository;

    public List<Pedido> listarTodos() {
        return pedidoRepository.findAll();
    }

    public Pedido buscarPorId(Long id) {
        return pedidoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pedido no encontrado con id: " + id));
    }

    // --- MÉTODO PRINCIPAL: Crear un pedido (HU04) ---
    @Transactional
    public Pedido crearPedido(Pedido pedido) {
        // 1. Validar RN1: El pedido debe tener al menos un detalle
        if (pedido.getDetalles() == null || pedido.getDetalles().isEmpty()) {
            throw new RuntimeException("RN1: El pedido debe tener al menos un producto");
        }

        // 2. Validar número de pedido
        if (pedido.getNumeroPedido() == null || pedido.getNumeroPedido().trim().isEmpty()) {
            throw new RuntimeException("El número de pedido es obligatorio");
        }

        // 3. Validar y recargar el cliente desde la base de datos
        if (pedido.getCliente() == null || pedido.getCliente().getId() == null) {
            throw new RuntimeException("El cliente es obligatorio");
        }
        
        Cliente clienteReal = clienteRepository.findById(pedido.getCliente().getId())
                .orElseThrow(() -> new RuntimeException("Cliente no encontrado en la base de datos"));
        
        pedido.setCliente(clienteReal);

        // 4. Procesar cada detalle
        for (DetallePedido detalle : pedido.getDetalles()) {
            // Buscar el producto real en la base de datos
            Producto producto = productoRepository.findById(detalle.getProducto().getId())
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

            // Validar RN3: El producto debe estar disponible
            if (!producto.getDisponible()) {
                throw new RuntimeException("RN3: El producto '" + producto.getNombre() + "' no está disponible");
            }

            // Validar RN2: La cantidad debe ser mayor a 0
            if (detalle.getCantidad() == null || detalle.getCantidad() <= 0) {
                throw new RuntimeException("RN2: La cantidad debe ser mayor que cero");
            }

            // Asignar el producto real y el precio actual
            detalle.setProducto(producto);
            detalle.setPrecioUnitario(producto.getPrecio());
            
            // Calcular subtotal (RN5)
            detalle.calcularSubtotal();
            
            // Vincular el detalle al pedido
            detalle.setPedido(pedido);
        }

        // 5. Calcular el total del pedido (RN6)
        pedido.calcularTotal();

        // 6. Guardar todo (el cascade se encarga de guardar los detalles)
        return pedidoRepository.save(pedido);
    }

    // --- MÉTODO PARA CAMBIAR ESTADO (HU05) ---
    @Transactional
    public Pedido actualizarEstado(Long id, String nuevoEstado) {
        Pedido pedido = buscarPorId(id);
        try {
            pedido.setEstado(com.saborurbano.restaurante.model.EstadoPedido.valueOf(nuevoEstado.toUpperCase()));
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Estado no válido: " + nuevoEstado);
        }
        return pedidoRepository.save(pedido);
    }

    public void eliminar(Long id) {
        Pedido pedido = buscarPorId(id);
        pedidoRepository.delete(pedido);
    }
}