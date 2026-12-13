# syntax=docker/dockerfile:1

# --- Etapa 1: compilar el SPA de React ---
FROM node:22-slim AS frontend

WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
# vite.config.js escribe el build en ../public/backoffice
RUN npm run build

# --- Etapa 2: aplicación Rails ---
FROM ruby:3.4-slim

ENV RAILS_ENV=production \
    BUNDLE_WITHOUT="development:test" \
    BUNDLE_JOBS=4 \
    RAILS_LOG_TO_STDOUT=enabled \
    RAILS_SERVE_STATIC_FILES=enabled

RUN apt-get update -qq && \
    apt-get install -y --no-install-recommends build-essential libpq-dev tzdata && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY Gemfile Gemfile.lock ./
RUN bundle install

COPY . .
COPY --from=frontend /app/public/backoffice ./public/backoffice

EXPOSE 3000

# En el plan gratuito no hay pre-deploy: migra al arrancar y luego levanta Puma.
CMD ["sh", "-c", "bin/rails db:migrate && bin/rails server -b 0.0.0.0 -p ${PORT:-3000}"]
