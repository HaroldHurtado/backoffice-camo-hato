# Backoffice CamoHato

Backoffice de administración construido con **Rails 8.1** (API JSON + SPA) y **React 19 + Vite + Bootstrap 5.3**, sobre **PostgreSQL**.

## Requisitos

- Ruby 3.4 (ver `.ruby-version`)
- Node 22 (ver `frontend/.nvmrc`)
- PostgreSQL 14+

## Puesta en marcha

```bash
bundle install
cd frontend && npm install && cd ..

bin/rails db:prepare
ADMIN_EMAIL=admin@camohato.local ADMIN_PASSWORD=ChangeMe123! bin/rails db:seed
bin/dev
```

- Backoffice React (Vite): http://localhost:5173
- API Rails (JSON): http://localhost:3000/api/v1
- SPA compilada servida por Rails: http://localhost:3000/backoffice

`bin/dev` levanta Rails en el puerto 3000 y Vite en el 5173 (que redirige `/api` a Rails).

## Comandos

| Tarea | Comando |
|---|---|
| Levantar todo | `bin/dev` |
| Tests backend | `bundle exec rspec` |
| Tests frontend | `cd frontend && npm test` |
| Lint backend | `bundle exec rubocop` |
| Lint frontend | `cd frontend && npm run lint` |
| Build del frontend | `cd frontend && npm run build` |

## Autenticación

Hay dos mecanismos sobre la misma API:

- **Backoffice**: sesión por cookie (Devise) protegida con token CSRF. La pantalla de login está en la raíz de la SPA.
- **App móvil**: token de API enviado como `Authorization: Bearer <token>`.

Los usuarios no tienen registro público: se crean con `db/seeds.rb` o desde consola (`User.create!(...)`).

### Endpoints

Respuestas con el formato `{ "data": ..., "errors": [...] }`.

| Método y ruta | Uso |
|---|---|
| `GET /api/v1/csrf` | Token CSRF para el backoffice |
| `POST /api/v1/auth/session` | Login backoffice `{ "user": { "email", "password" } }` |
| `GET /api/v1/auth/session` | Usuario de la sesión actual |
| `DELETE /api/v1/auth/session` | Cerrar sesión |
| `POST /api/v1/auth/password` | Solicitar recuperación de contraseña |
| `PUT /api/v1/auth/password` | Cambiar contraseña con el token del correo |
| `POST /api/v1/auth/api_token` | Login móvil: devuelve `{ token, user }` |
| `GET /api/v1/auth/api_token` | Usuario dueño del token |
| `DELETE /api/v1/auth/api_token` | Revocar el token |

Ejemplo para la app móvil:

```bash
curl -H "Content-Type: application/json" \
  -d '{"user":{"email":"admin@camohato.local","password":"ChangeMe123!"}}' \
  http://localhost:3000/api/v1/auth/api_token

curl -H "Authorization: Bearer <token>" http://localhost:3000/api/v1/auth/api_token
```

El token se guarda en la base como digest SHA-256 y se muestra una única vez al iniciar sesión; cada login rota el token anterior.

## Gestión del hato

Módulos `Animals`, `Genealogy` y `Health_Records` (namespace Rails `Herd`). Todos los endpoints requieren sesión del backoffice o token Bearer.

| Método y ruta | Uso |
|---|---|
| `GET /api/v1/herd/animals` | Listado con filtros `ear_tag`, `herd_category`, `status` |
| `POST /api/v1/herd/animals` | Crear animal |
| `GET /api/v1/herd/animals/:id` | Ficha con genealogía y últimos eventos sanitarios |
| `PATCH /api/v1/herd/animals/:id` | Editar animal |
| `DELETE /api/v1/herd/animals/:id?archive_status=archived` | Borrado lógico (`archived`, `sold` o `deceased`) |
| `GET/POST/PATCH/DELETE /api/v1/herd/animals/:animal_id/genealogy` | Genealogía (opcional, 0 a 1) |
| `GET/POST/PATCH/DELETE /api/v1/herd/animals/:animal_id/health_records` | Historial sanitario (1 a muchos) |

Reglas principales:

- `ear_tag_code` único entre animales activos (índice único parcial en PostgreSQL).
- El padre debe ser macho, la madre hembra, sin ciclos y con fecha de nacimiento anterior a la cría.
- Los eventos sanitarios no pueden tener fecha futura; `next_due_date` sí puede ser futura.
- El período de retiro de un medicamento se calcula y se expone como `withdrawal_active` / `withdrawal_end_date`.
- Los animales nunca se borran: se archivan y conservan genealogía e historial.

Etiquetas visibles y mensajes de validación en español: `config/locales/es.yml` (Rails) y `frontend/src/constants/animals.js` (UI).

## Correos

- **Desarrollo**: se escriben en `tmp/mails/` (no se envían).
- **Producción**: SMTP configurado por variables de entorno.

## Despliegue en Heroku

El `Procfile` ya incluye `web` y `release` (migraciones). Buildpacks, en este orden: `heroku/nodejs` y luego `heroku/ruby` (el build del frontend lo hace `heroku-postbuild` y se copia a `public/backoffice`).

Config vars necesarias:

| Variable | Uso |
|---|---|
| `RAILS_MASTER_KEY` | Contenido de `config/master.key` |
| `RAILS_ENV` | `production` |
| `RAILS_SERVE_STATIC_FILES` | `enabled` |
| `RAILS_LOG_TO_STDOUT` | `enabled` |
| `APP_HOST` | Host público de la app (por ejemplo `mi-app.herokuapp.com`) |
| `BACKOFFICE_URL` | URL pública del backoffice para los enlaces de correo |
| `SMTP_ADDRESS`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `MAIL_FROM` | Envío de correos |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Solo para `heroku run rails db:seed` |

Heroku Postgres se agrega como addon y expone `DATABASE_URL` automáticamente.
