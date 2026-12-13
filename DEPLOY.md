# Despliegue gratuito: Render + Neon

## 1. Base de datos (Neon)

1. Crea una cuenta en https://neon.tech (gratis).
2. **New Project** → elige nombre y región (US East suele ir bien con Render Oregón).
3. Copia la **connection string** del panel:
   `postgresql://usuario:clave@ep-xxxx.us-east-2.aws.neon.tech/neondb?sslmode=require`
   Usa la conexión directa (no la "pooled") para que las migraciones funcionen.

## 2. App en Render

1. https://dashboard.render.com → **New → Web Service**.
2. Conecta el repo `HaroldHurtado/backoffice-camo-hato` (rama `main`).
3. Runtime: **Docker** (Render detecta el `Dockerfile`).
4. Plan: **Free**.
5. Variables de entorno:

| Variable | Valor |
|---|---|
| `RAILS_MASTER_KEY` | Contenido de `config/master.key` (`cat config/master.key`) |
| `DATABASE_URL` | Connection string de Neon |
| `BACKOFFICE_URL` | `https://<servicio>.onrender.com/backoffice` |
| `APP_HOST` | `<servicio>.onrender.com` |

6. **Deploy**. La primera vez tarda varios minutos (compila Node y Ruby).

## 3. Usuario administrador

Con el servicio desplegado, en Render → **Shell**:

```bash
ADMIN_EMAIL=tu@correo.com ADMIN_PASSWORD=TuClaveSegura123 bin/rails db:seed
```

## Notas

- El plan gratuito duerme el servicio tras 15 min sin tráfico: el primer acceso tarda ~30-60 s.
- Neon pausa la base por inactividad y despierta sola.
- Cada push a `main` redepliega.
- Para recuperar contraseñas por correo en producción hacen falta las variables SMTP (ver README).
