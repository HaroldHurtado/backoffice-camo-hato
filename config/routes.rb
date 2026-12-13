Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    namespace :v1 do
      get "health", to: "health#index"
    end
  end

  # Backoffice (SPA de React). En desarrollo lo sirve Vite en el puerto 5173;
  # en producción Rails entrega el build de public/backoffice.
  get "/backoffice", to: "backoffice#index", as: :backoffice
  get "/backoffice/*path", to: "backoffice#index", format: false

  root to: redirect("/backoffice")
end
