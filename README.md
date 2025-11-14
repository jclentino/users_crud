API REST - Gestión de usuarios
================================================

Instalación:
1. Clona el repo.
2. npm install
3. Crea un archivo .env en la raiz basado en el archivo .env.example.
4. npm run dev

Endpoints principales:
- GET  /api/ping -> ping (compatibilidad)
- POST /api/register   -> registrar usuario
- POST /api/login      -> iniciar sesión (devuelve JWT)
- GET  /api/users      -> listar usuarios (PROTEGIDO)
- GET  /api/users/:id  -> obtener usuario (PROTEGIDO)
- POST /api/users      -> crear usuario (PROTEGIDO)
- DELETE /api/users/:id -> eliminar (PROTEGIDO)
- GET  /api/docs       -> Swagger Docs
