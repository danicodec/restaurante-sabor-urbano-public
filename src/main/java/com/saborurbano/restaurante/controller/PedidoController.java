package com.saborurbano.restaurante.controller;

import com.saborurbano.restaurante.model.Pedido;
import com.saborurbano.restaurante.service.PedidoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.saborurbano.restaurante.dto.PedidoRequest;

import java.util.List;

@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {

    @Autowired
    private PedidoService pedidoService;

    // GET: Listar todos los pedidos
    @GetMapping
    public List<Pedido> listar() {
        return pedidoService.listarTodos();
    }

    // GET: Buscar un pedido por ID
    @GetMapping("/{id}")
    public ResponseEntity<Pedido> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(pedidoService.buscarPorId(id));
    }

    // POST: Crear un nuevo pedido (HU04)
    @PostMapping
    public ResponseEntity<?> crear(@RequestBody PedidoRequest request) {
        try {
            // Convertimos el DTO a Entidad manualmente en el servicio
            Pedido nuevoPedido = pedidoService.crearPedidoDesdeDTO(request);
            return ResponseEntity.ok(nuevoPedido);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // PATCH: Actualizar el estado de un pedido (HU05)
    @PatchMapping("/{id}/estado")
    public ResponseEntity<Pedido> actualizarEstado(@PathVariable Long id, @RequestParam String nuevoEstado) {
        Pedido pedidoActualizado = pedidoService.actualizarEstado(id, nuevoEstado);
        return ResponseEntity.ok(pedidoActualizado);
    }

    // DELETE: Eliminar un pedido
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        pedidoService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}