Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Rutas de Devise desactivadas: la autenticación se expone con endpoints JSON propios
  # en /api/v1/auth (el backoffice React y la app móvil consumen la misma API).
  devise_for :users, skip: :all

  namespace :api do
    namespace :v1 do
      get "health", to: "health#index"
      get "csrf", to: "csrf#show"

      namespace :auth do
        # Backoffice: sesión por cookie.
        resource :session, only: %i[show create destroy], controller: "sessions"
        # Recuperación de contraseña.
        resource :password, only: %i[create update], controller: "passwords"
        # App móvil: token de API (Authorization: Bearer).
        resource :api_token, only: %i[show create destroy], controller: "api_tokens"
      end

      # Gestión del hato: animales, genealogía e historial sanitario.
      namespace :herd do
        resources :animals, only: %i[index show create update destroy] do
          resource :genealogy, only: %i[show create update destroy], controller: "genealogies"
          resources :health_records, only: %i[index create update destroy], controller: "health_records"
        end
      end
    end
  end

  # Backoffice (SPA de React). En desarrollo lo sirve Vite en el puerto 5173;
  # en producción Rails entrega el build de public/backoffice.
  get "/backoffice", to: "backoffice#index", as: :backoffice
  get "/backoffice/*path", to: "backoffice#index", format: false

  root to: redirect("/backoffice")
end
