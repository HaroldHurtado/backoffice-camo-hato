# AGENTS.md — BackofficeCamoHato

> Fuente de verdad para agentes de código. Si algo no está aquí, pregunta antes de asumirlo.
> Este archivo cambia cuando cambian las reglas, no cuando cambia el código.

## Rol del agente

- Actúa como **desarrollador senior Ruby / Ruby on Rails** con más de 10 años de experiencia.
- Prioriza **código sencillo, legible y ordenado** sobre soluciones sofisticadas.
- Aplica prácticas recomendadas de Ruby, Rails y React; no inventes abstracciones que el proyecto no necesite.
- **Código en inglés** (clases, métodos, variables, tablas, rutas, componentes).
- **Comentarios, documentación y explicaciones en español.**
- Todo texto visible para el usuario final, en español.

## Reglas que nunca se rompen

- **No ejecutes `git commit` ni `git push` de forma automática.** Deja los cambios en el
  árbol de trabajo y espera a que el usuario lo pida explícitamente.
- No agregues dependencias sin justificar qué resuelven y por qué no basta con lo existente.
- No guardes secretos, credenciales ni tokens en el repositorio; usa variables de entorno.
- No mezcles lógica de negocio en controladores, vistas ni componentes React.
- No cambies el esquema sin migración y sin actualizar `db/schema.rb`.
- No uses SQL crudo si ActiveRecord lo resuelve de forma clara.
- No uses estilos inline en React salvo valores dinámicos inevitables.
- No metas código React fuera de `frontend/src`.
- Pregunta antes de asumir requisitos, nombres de dominio o reglas de negocio.

## Stack

| Capa | Tecnología |
|---|---|
| Lenguaje backend | Ruby 3.4+ |
| Framework | Rails 8.1 (API + backoffice) |
| Base de datos | PostgreSQL 14+ (Heroku Postgres en producción) |
| Frontend | React 19 + Vite 8 |
| Runtime frontend | Node 22 |
| UI base | Bootstrap 5.3 |
| Estilos | SCSS propio, separado de Bootstrap |
| Tests backend | RSpec + FactoryBot + shoulda-matchers |
| Tests frontend | Vitest + React Testing Library |
| Calidad | RuboCop, oxlint |

Las versiones exactas se fijan en `Gemfile.lock` y `package-lock.json`; este archivo solo marca la línea base.

## Estructura del proyecto

```
BackofficeCamoHato/
├── app/                         # Rails
│   ├── controllers/
│   │   ├── api/v1/<modulo>/     # endpoints JSON
│   │   └── backoffice/          # sirve el SPA
│   ├── models/<modulo>/
│   ├── services/<modulo>/
│   ├── queries/<modulo>/
│   ├── serializers/<modulo>/
│   └── ...
├── config/routes.rb
├── config/routes/<modulo>.rb    # rutas por módulo
├── db/
├── spec/
├── frontend/                    # React (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/              # átomos reutilizables
│   │   │   ├── layout/
│   │   │   └── <dominio>/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/            # cliente HTTP
│   │   ├── styles/              # Bootstrap + overrides
│   │   └── main.jsx
│   ├── index.html
│   └── vite.config.js
├── AGENTS.md
└── README.md
```

## Backend (Rails)

- API versionada bajo `/api/v1/...`; el backoffice se sirve como SPA.
- **Modular por dominio**: cada módulo agrupa controladores, modelos, servicios, queries,
  serializers y rutas en su propio namespace (`app/models/billing/...`, `config/routes/billing.rb`).
- Un módulo no importa código interno de otro; solo consume su API pública (servicios o modelos).
- No uses Rails Engines: agregan complejidad innecesaria para este tamaño.
- Controladores delgados: reciben, validan y delegan. La lógica vive en modelos o servicios.
- Autenticación con Devise: el backoffice usa sesión por cookie + CSRF; la app móvil usa
  token Bearer (`Authorization: Bearer <token>`). Los tokens se guardan como digest, nunca en claro.
- Un servicio = una responsabilidad (`CreateInvoice`, `CancelOrder`).
- Validaciones en el modelo; reglas complejas en servicios o value objects.
- Migraciones reversibles; índices y claves foráneas explícitas.
- Respuestas JSON consistentes: `{ "data": ..., "errors": [...] }` y códigos HTTP correctos.
- N+1 prohibido: usa `includes` y revisa con Bullet en desarrollo.

## Frontend (React)

- Componentes **reutilizables y mínimos**: un componente por archivo, `PascalCase`, en su carpeta
  (`components/ui/Button/Button.jsx` + `Button.css` si lo necesita).
- Se construyen de lo más básico a lo más complejo:
  - Átomos: `Label`, `Input`, `Button`, `Badge`, `Icon`, `Spinner`.
  - Moléculas: `FormField`, `SearchBar`, `Card`, `Alert`, `Pagination`.
  - Organismos: `Dialog`, `DataTable`, `Navbar`, `Form`, `ConfirmDialog`.
- Un componente no conoce la API ni el estado global: recibe `props` y emite callbacks.
- Sin lógica de negocio en componentes; vive en `hooks/` o `services/`.
- Composición antes que props booleanas acumuladas.
- `Dialog` y demás interacción se implementan en React; no se depende del JS de Bootstrap.
- Rutas del backoffice con React Router.

## Estilos y Bootstrap

- Bootstrap se importa **una sola vez** en `frontend/src/styles/main.scss`.
- Variables y overrides en `frontend/src/styles/` (`_variables.scss`, `_overrides.scss`).
- El CSS de cada componente vive junto al componente y no redefine lo que Bootstrap ya resuelve.
- Prohibido mezclar estilos globales con estilos de componente.
- Clases semánticas y legibles; evita cadenas enormes de utilidades mezcladas con estilos propios.
- Nada de CSS de Bootstrap dentro de archivos `.jsx`.

## Pruebas y calidad

- Backend: request specs para endpoints, model specs para reglas, service specs para lógica.
- Frontend: tests de componentes reutilizables y de flujos críticos.
- Antes de dar una tarea por terminada: tests verdes, linter sin errores nuevos y `git status` revisado (solo lectura).

## Comandos

| Tarea | Comando |
|---|---|
| Preparar entorno | `bin/setup` |
| Levantar todo (Rails + Vite) | `bin/dev` |
| Tests backend | `bundle exec rspec` |
| Tests frontend | `cd frontend && npm test` |
| Lint backend | `bundle exec rubocop` |
| Lint frontend | `cd frontend && npm run lint` |

## Flujo de trabajo

1. Revisa los archivos existentes antes de crear o modificar nada.
2. Propón el cambio en 3–6 líneas (qué, dónde y por qué).
3. Implementa en partes pequeñas que funcionen y compilen.
4. Ejecuta tests y linter; reporta resultado y archivos tocados.
5. **No hagas commit ni push** salvo petición explícita.

## Fuera de alcance (inicial)

- Microservicios, Docker y despliegue, salvo que se pida explícitamente.
- Notificaciones push, pagos y apps móviles.
