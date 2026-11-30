package com.saborurbano.restaurante.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Table(name = "clientes")
@Data 
@NoArgsConstructor 
@AllArgsConstructor 
@Builder
public class Cliente {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "La identificación es obligatoria")
    @Column(unique = true, nullable = false, length = 30)
    private String identificacion;

    @NotBlank(message = "El nombre del cliente es obligatorio")
    @Column(nullable = false, length = 100)
    private String nombre;

    // --- CORREGIDO: Campos que faltaban en la guía ---
    @NotBlank(message = "El teléfono es obligatorio")
    @Column(length = 20)
    private String telefono;

    @NotBlank(message = "El correo es obligatorio")
    @Email(message = "El formato del correo no es válido")
    @Column(nullable = false, length = 100)
    private String correo;

    // --- MÉTODOS MANUALES ---
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getIdentificacion() {
        return identificacion;
    }

    public void setIdentificacion(String identificacion) {
        this.identificacion = identificacion;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getTelefono() {
        return telefono;
    }

    public void setTelefono(String telefono) {
        this.telefono = telefono;
    }

    public String getCorreo() {
        return correo;
    }

    public void setCorreo(String correo) {
        this.correo = correo;
    }
}