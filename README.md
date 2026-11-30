# 🍔 Sabor Urbano - Sistema de Gestión de Pedidos

Este proyecto es una aplicación web fullstack desarrollada para el **Laboratorio 4** del curso de **Técnicas de Programación**. Digitaliza el catálogo y la gestión de pedidos del restaurante "Sabor Urbano".

## 👥 Integrantes
*   Josue Daniel Ramirez
*   Cristian Alejandro Restrepo Castro
*   Dahiana Noreña Gómez


## 🛠️ Tecnologías Utilizadas
*   **Backend:** Java 21, Spring Boot 3.2.5, Spring MVC, Spring Data JPA, Hibernate.
*   **Frontend:** HTML5, CSS3, JavaScript (Fetch API), Bootstrap 5.
*   **Base de Datos:** MySQL 8.0.
*   **Herramientas:** Maven, Git, GitHub, VS Code, IntelliJ IDEA.

## 📋 Características Principales
*   **CRUD Completo:** Gestión de Categorías, Productos y Clientes.
*   **Gestión de Pedidos (Transaccional):** Creación de pedidos con múltiples productos, cálculo automático de subtotales y total.
*   **Reglas de Negocio:** Validación de disponibilidad de productos, cantidades mayores a cero y persistencia transaccional.
*   **Cambio de Estado:** Actualización del estado del pedido (Pendiente, En Preparación, Listo, Entregado, Cancelado).
*   **Diseño Responsive:** Interfaz amigable con Bootstrap 5.

## 🚀 Instrucciones de Ejecución

### Prerrequisitos
*   Java 21 (JDK)
*   Maven
*   MySQL Server

### Pasos

1. **Clona el repositorio:**
   
   ```bash
   git clone https://github.com/danicodec/restaurante-sabor-urbano-public.git
   cd restaurante-sabor-urbano

2. **Configura la base de datos en MySQL**

   Instalar MySQL (solo la primera vez en un IDE nuevo):
   ```bash
   sudo apt update && sudo apt install mysql-server -y
    ```
   Arrancar MySQL:
   ```bash
   sudo service mysql start
    ```
   Crear el usuario y la base de datos (solo la primera vez):
    ```bash
   sudo mysql -e "CREATE USER 'saborurbano'@'localhost' IDENTIFIED BY 'saborurbano123'; GRANT ALL PRIVILEGES ON *.* TO 'saborurbano'@'localhost'; FLUSH PRIVILEGES;"
    ```

3. Verifica el archivo src/main/resources/application.properties con las credenciales.

4. Ejecuta la aplicación:

   ```bash
   mvn spring-boot:run
   ```
   
5. Abre tu navegador en http://localhost:8080
