module Api
  module V1
    module Auth
      # Sesión del backoffice (cookie + CSRF). La app móvil usa api_tokens.
      class SessionsController < BaseController
        before_action :require_session!, only: :show

        # GET /api/v1/auth/session
        def show
          render_data({ user: UserSerializer.call(current_user) })
        end

        # POST /api/v1/auth/session
        def create
          user = authenticate_by_credentials!
          return unless user

          sign_in(user)
          render_data({ user: UserSerializer.call(user) })
        end

        # DELETE /api/v1/auth/session
        def destroy
          sign_out(:user)
          head :no_content
        end

        private

        def require_session!
          return if user_signed_in?

          render_error("Debes iniciar sesión", :unauthorized)
        end
      end
    end
  end
end
