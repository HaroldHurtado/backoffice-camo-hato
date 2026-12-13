class ApplicationController < ActionController::API
  # La app es API-only, pero el backoffice usa sesión por cookie: protegemos
  # las peticiones mutables con CSRF (la app móvil usa token Bearer y lo omite).
  include ActionController::RequestForgeryProtection

  protect_from_forgery with: :exception

  rescue_from ActionController::InvalidAuthenticityToken do
    render json: { data: nil, errors: [ "Token CSRF inválido o ausente" ] }, status: :unprocessable_content
  end
end
