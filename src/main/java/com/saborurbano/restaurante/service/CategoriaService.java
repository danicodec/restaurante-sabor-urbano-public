package com.saborurbano.restaurante.service;

import com.saborurbano.restaurante.model.Categoria;
import com.saborurbano.restaurante.repository.CategoriaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoriaService {

    // Inyección de dependencia: Spring nos da el repositorio listo para usar
    @Autowired
    private CategoriaRepository categoriaRepository;

    // Listar todas las categorías
    public List<Categoria> listarTodas() {
        return categoriaRepository.findAll();
    }

    // Buscar una categoría por ID
    public Categoria buscarPorId(Long id) {
        return categoriaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada con id: " + id));
    }

    // Guardar (crear o actualizar) una categoría
    public Categoria guardar(Categoria categoria) {
        return categoriaRepository.save(categoria);
    }

    // Eliminar una categoría
    public void eliminar(Long id) {
        // Primero verificamos que exista para lanzar un error claro si no
        Categoria categoria = buscarPorId(id);
        categoriaRepository.delete(categoria);
    }
}