# API de Usuarios

Esta API imita las condiciones de una API de peticiones.online, y modifica estas peticiones para poder ser de uso experimental en otros trabajos.

### Documentacion
- Swagger UI en http://localhost:8080/swagger-ui.html (con la aplicación en marcha)

## Dependencias

- JDK 21 o superior
- Conexión a internet para el primer lanzamiento

## Despliegue

Para usar esta API REST, los siguientes pasos son recomendados:

1. Abre el repositorio dentro del IDE de IntelliJ (Versión 2026.3.2)
   - En caso de tener problemas con Maven, degradar Maven a 3.9 o inferior si IntelliJ es inferior a esta.
2. Sincroniza todas las dependencias de Maven
3. Ejecuta el archivo creacion.sql en docs/.
4. Lanza el proyecto Maven con el Runner de IntelliJ
5. Conecta con la API a través de sus rutas

## Endpoints
Se usan identificadores ID que son Long. Aceptan valores numéricos. El paginado se puede pedir en la lista de usuarios, pudiendo especificar páginas, pero con límites establecidos en application.properties.

### Usuarios `/api/users`

| Método y ruta | Qué hace | Respuestas |
|---|---|---|
| `GET /api/users` | Lista los usuarios paginados, filtro con `?texto=` para buscar por usuario o credenciales | 200 |
| `GET /api/users/{id}` | Devuelve un usuario | 200 · 404 |
| `POST /api/users` | Crea un usuario | 201 · 400 · 409 |
| `PUT /api/users/{id}` | Modifica un usuario | 200 · 400 · 404 · 409 |
| `DELETE /api/users/{id}` | Borra un usuario | 204 · 404|

## Cambios realizados
- Al no ser 1 a 1 la base de datos de peticiones.online, esta API no necesita de parámetros como `_id`, por lo tanto, estos datos han de ser obviados.
- El servidor asigna lo s IDs, por lo que escribirlos en las peticiones no importa.
- Si no hay datos en la base de datos, se crean automaticamente al reiniciar la API.