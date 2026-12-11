# Facturacion

API .NET 10 por capas + front Angular con Angular Material + JSPDF

## Arrancar

**Docker (todo):**

    docker compose up -d --build
    API + Swagger : http://localhost:8080/swagger
    Front         : http://localhost:8081

**Desarrollo (Visual Studio + ng serve):**

    docker compose up -d db          # solo la base
    # abrir Facturacion.sln y F5  ->  http://localhost:8080/swagger
    cd Frontend
    npm install
    npm start                        # http://localhost:4200

Usuario y clave: `AUTH_USER` / `AUTH_PASSWORD` del archivo `.env` (login en el front o `POST /api/auth/login` en Swagger;
el token se pega en el boton **Authorize**).

## Estructura

    src/Facturacion/                       API (.NET 10)
      Domain/Entities                   entidades (X.Generated.cs + X.cs)
      Application/                      Abstractions, Dtos, Validators (FluentValidation), Services
      Infrastructure/                   Persistence (EF Core, Repository, Configurations), Security (JWT)
      Controllers/                      un controlador por tabla + AuthController
      Extensions/                       Swagger, JWT/CORS, manejo de errores
    Frontend/src/app/                   Angular (NgModules)
      config/                           AppConfigService (environment.ts + assets/config.json)
      core/security/                    login, token, guard, interceptor Bearer
      layout/                           shell (toolbar + menu lateral)
      services/                         capa de consumo: BaseApiService + <tabla>.service.ts
      features/<tabla>/                 listado (tabla Material), formulario reactivo (dialogo), modulo y rutas
      shared/                           MaterialModule, SharedModule, bases CrudListBase / CrudFormBase
    Frontend/src/types/                 interfaces TypeScript de cada tabla

## Variables de entorno

| Variable | Donde | Para que |
|---|---|---|
| DB_HOST / DB_PORT / DB_NAME / DB_USER / DB_PASSWORD | API | conexion a PostgreSQL |
| JWT_KEY / JWT_ISSUER / JWT_AUDIENCE / JWT_MINUTES | API | firma y vigencia del token |
| AUTH_USER / AUTH_PASSWORD | API | usuario del login (version simple) |
| CORS_ORIGINS | API | origenes del front permitidos |
| AUTO_MIGRATE | API | aplica migraciones al arrancar |
| API_URL / APP_NAME | contenedor del front | generan `assets/config.json` al arrancar |

