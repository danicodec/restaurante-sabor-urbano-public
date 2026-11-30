package com.saborurbano.restaurante.controller;

import com.saborurbano.restaurante.model.Categoria;
import com.saborurbano.restaurante.service.CategoriaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categorias")
public class CategoriaController {

    @Autowired
    private CategoriaService categoriaService;

    // GET: Listar todas las categorías
    @GetMapping
    public List<Categoria> listar() {
        return categoriaService.listarTodas();
    }

    // GET: Buscar una categoría por ID
    @GetMapping("/{id}")
    public ResponseEntity<Categoria> buscarPorId(@PathVariable Long id) {
        Categoria categoria = categoriaService.buscarPorId(id);
        return ResponseEntity.ok(categoria);
    }

    // POST: Crear una nueva categoría
    @PostMapping
    public Categoria crear(@RequestBody Categoria categoria) {
        return categoriaService.guardar(categoria);
    }

    // PUT: Actualizar una categoría existente
    @PutMapping("/{id}")
    public ResponseEntity<Categoria> actualizar(@PathVariable Long id, @RequestBody Categoria categoriaDetalles) {
        Categoria categoria = categoriaService.buscarPorId(id);
        
        categoria.setCodigo(categoriaDetalles.getCodigo());
        categoria.setNombre(categoriaDetalles.getNombre());
        categoria.setDescripcion(categoriaDetalles.getDescripcion());
        categoria.setActivo(categoriaDetalles.getActivo());

        Categoria actualizada = categoriaService.guardar(categoria);
        return ResponseEntity.ok(actualizada);
    }

    // DELETE: Eliminar una categoría
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        categoriaService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}