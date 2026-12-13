module Api
  module V1
    module Auth
      # Recuperación de contraseña por email.
      class PasswordsController < BaseController
        # POST /api/v1/auth/password
        # Responde siempre 204 para no revelar si el email está registrado.
        def create
          user = User.find_by(email: user_params[:email].to_s.strip.downcase)
          user&.send_reset_password_instructions
          head :no_content
        end

        # PUT /api/v1/auth/password
        def update
          user = User.reset_password_by_token(
            reset_password_token: user_params[:reset_password_token],
            password: user_params[:password],
            password_confirmation: user_params[:password_confirmation]
          )

          if user.errors.empty?
            head :no_content
          else
            render_error(user.errors.full_messages, :unprocessable_content)
          end
        end
      end
    end
  end
end
