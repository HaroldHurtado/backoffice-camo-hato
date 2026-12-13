module Api
  module V1
    module Auth
      # Token de API para la app móvil (Authorization: Bearer <token>).
      class ApiTokensController < BaseController
        include ApiTokenAuthentication

        # Sin cookie de sesión no hay CSRF que verificar.
        skip_before_action :verify_authenticity_token
        before_action :authenticate_api_token!, only: %i[show destroy]

        # GET /api/v1/auth/api_token
        def show
          render_data({ user: UserSerializer.call(current_api_user) })
        end

        # POST /api/v1/auth/api_token
        def create
          user = User.find_for_authentication(email: user_params[:email])

          unless user&.valid_password?(user_params[:password])
            return render_error("Email o contraseña inválidos", :unauthorized)
          end

          user.update_tracked_fields!(request)
          token = user.generate_api_token!

          render_data({ token: token, user: UserSerializer.call(user) })
        end

        # DELETE /api/v1/auth/api_token
        def destroy
          current_api_user.revoke_api_token!
          head :no_content
        end
      end
    end
  end
end
