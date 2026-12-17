# StockPro

Sistema web de gestión de inventario y ventas para pequeños negocios.

## Tecnologías actuales

- Node.js
- Express
- JavaScript
- Git

## Funcionalidades implementadas

- Consulta de productos.
- Búsqueda de productos por ID.
- Registro de productos.
- Actualización de productos.
- Eliminación de productos.
- Validación de datos.
- Arquitectura por capas.

## API REST

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/productos | Listar productos |
| GET | /api/productos/:id | Buscar producto |
| POST | /api/productos | Registrar producto |
| PUT | /api/productos/:id | Actualizar producto |
| DELETE | /api/productos/:id | Eliminar producto |

## Instalación y ejecución

```bash
npm install
node server.js
```

Servidor disponible en http://localhost:3000.

## Próximas funcionalidades

- Persistencia de datos con MySQL.
- Gestión de ventas.
- Autenticación de usuarios.
- Interfaz web.
- Pruebas automatizadas.
- Despliegue con Docker.

## Autor

Luis Ángel Castro González
