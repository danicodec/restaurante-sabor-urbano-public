-- 1. Insertar Categorías (ignora si ya existen)
INSERT IGNORE INTO categorias (codigo, nombre, descripcion, activo) VALUES 
('CAT01', 'Entradas', 'Para empezar', 1),
('CAT02', 'Platos Fuertes', 'Comida principal', 1),
('CAT03', 'Bebidas', 'Jugos y refrescos', 1),
('CAT04', 'Postres', 'Dulces y café', 1);

-- 2. Insertar Productos (ignora si ya existen)
INSERT IGNORE INTO productos (codigo, nombre, descripcion, precio, disponible, categoria_id) VALUES 
('P001', 'Hamburguesa Clásica', 'Carne, queso y vegetales', 18000.00, 1, 2),
('P002', 'Limonada Natural', 'Jugo de limón fresco', 6000.00, 1, 3),
('P003', 'Papas Fritas', 'Porción grande', 8000.00, 1, 1),
('P004', 'Brownie con Helado', 'Postre de chocolate', 12000.00, 1, 4);

-- 3. Insertar Clientes (ignora si ya existen)
INSERT IGNORE INTO clientes (identificacion, nombre, telefono, correo) VALUES 
('123456', 'Juan Pérez', '3001234567', 'juan@correo.com'),
('789012', 'María Gómez', '3109876543', 'maria@correo.com'),
('345678', 'Carlos Ruiz', '3205556666', 'carlos@correo.com');