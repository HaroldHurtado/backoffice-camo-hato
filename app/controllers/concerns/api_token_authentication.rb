# Autenticación de la app móvil con token Bearer.
# El token en claro solo se entrega al iniciar sesión; en la base se guarda su digest.
module ApiTokenAuthentication
  extend ActiveSupport::Concern

  included do
    before_action :authenticate_api_token!
  end

  private

  def authenticate_api_token!
    token = request.authorization.to_s[/\ABearer\s+(.+)\z/i, 1]
    @current_api_user = User.find_by_api_token(token)

    return if @current_api_user

    render json: { data: nil, errors: [ "Token de API inválido o ausente" ] }, status: :unauthorized
  end

  def current_api_user
    @current_api_user
  end
end
