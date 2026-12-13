# Autentica una petición del backoffice (sesión) o de la app móvil (token Bearer).
module AuthenticateRequest
  extend ActiveSupport::Concern

  included do
    before_action :authenticate_request!
  end

  private

  def authenticate_request!
    @current_request_user = session_user || token_user
    return if @current_request_user

    render json: { data: nil, errors: [ "Debes iniciar sesión o enviar un token válido" ] },
           status: :unauthorized
  end

  def current_request_user
    @current_request_user
  end

  def session_user
    current_user if user_signed_in?
  end

  def token_user
    token = request.authorization.to_s[/\ABearer\s+(.+)\z/i, 1]
    User.find_by_api_token(token)
  end
end
