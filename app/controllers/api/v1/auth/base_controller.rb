module Api
  module V1
    module Auth
      # Comportamiento compartido por los endpoints de autenticación.
      class BaseController < ApplicationController
        private

        def user_params
          params.require(:user).permit(:email, :password, :password_confirmation, :reset_password_token)
        end

        # Devuelve el usuario si el email y la contraseña son correctos.
        # Si no, responde 401 y devuelve nil.
        def authenticate_by_credentials!
          user = User.find_for_authentication(email: user_params[:email])

          return user if user&.valid_password?(user_params[:password])

          render_error("Email o contraseña inválidos", :unauthorized)
          nil
        end

        def render_data(data, status: :ok)
          render json: { data: data, errors: [] }, status: status
        end

        def render_error(messages, status)
          render json: { data: nil, errors: Array(messages) }, status: status
        end
      end
    end
  end
end
